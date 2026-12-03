import { useEffect, useRef, useState } from 'react'
import LobbyCard from './LobbyCard'

const SecaoJogo = ({ game, joinedRooms, onToggleJoin }) => {
  const trackRef = useRef(null)
  const [canGoBack, setCanGoBack] = useState(false)
  const [canGoForward, setCanGoForward] = useState(false)
  const trackId = `${game.id}-lobbies`

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const updateControls = () => {
      const maxScroll = track.scrollWidth - track.clientWidth
      setCanGoBack(track.scrollLeft > 1)
      setCanGoForward(maxScroll > 1 && track.scrollLeft < maxScroll - 1)
    }

    updateControls()
    track.addEventListener('scroll', updateControls, { passive: true })
    window.addEventListener('resize', updateControls)
    return () => {
      track.removeEventListener('scroll', updateControls)
      window.removeEventListener('resize', updateControls)
    }
  }, [game.salas])

  const moveTrack = (direction) => {
    if (trackRef.current) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      trackRef.current.scrollBy({ left: trackRef.current.clientWidth * direction, behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <section id={game.id} className="mb-4 pb-5" aria-labelledby={`${game.id}-title`}>
      <div className="mb-3 flex items-center gap-3 max-sm:gap-[.6rem]">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[1.4rem] ${game.id === 'fc' ? 'bg-[#24d67e1f] text-[#62efa4]' : game.id === 'cs' ? 'bg-[#ffa41c1f] text-[#ffc04d]' : 'bg-[#ff345f1f] text-[#ff6682]'}`} aria-hidden="true">{game.icone}</span>
        <div className="min-w-0"><h2 id={`${game.id}-title`} className="text-lg font-semibold max-sm:text-base">{game.nome}</h2><p className="text-sm text-[#aaaaaa] max-sm:text-xs">{game.descricao}</p></div>
        <span className="ml-auto shrink-0 text-xs text-[#aaaaaa]">{game.salas.length} {game.salas.length === 1 ? 'lobby' : 'lobbies'}</span>
      </div>
      <div className="relative -mx-3">
        <button type="button" onClick={() => moveTrack(-1)} disabled={!canGoBack} aria-controls={trackId} aria-label={`Lobbies anteriores de ${game.nome}`} className="absolute left-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-2xl text-white shadow-lg disabled:invisible focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]">‹</button>
        <div ref={trackRef} id={trackId} tabIndex={0} aria-label={`Lobbies de ${game.nome}`} className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:scroll-auto">
          {game.salas.map((room) => (
            <div key={room.id} className="min-w-0 flex-[0_0_100%] snap-start sm:flex-[0_0_calc((100%_-_1rem)/2)] 2xl:flex-[0_0_calc((100%_-_2rem)/3)]">
              <LobbyCard game={game} room={room} joined={joinedRooms.has(room.id)} onToggleJoin={onToggleJoin} />
            </div>
          ))}
        </div>
        <button type="button" onClick={() => moveTrack(1)} disabled={!canGoForward} aria-controls={trackId} aria-label={`Próximos lobbies de ${game.nome}`} className="absolute right-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-2xl text-white shadow-lg disabled:invisible focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]">›</button>
      </div>
    </section>
  )
}

export default SecaoJogo
