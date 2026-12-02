const LobbyDestaque = () => {
  return (
    <section className="h-full rounded-2xl bg-[#17171e] p-4" aria-labelledby="titulo-lobby-destaque">
      <h2 id="titulo-lobby-destaque" className="mb-4 flex items-center gap-2 text-base font-medium"><span className="text-[#c66bff]" aria-hidden="true">★</span>Lobby em destaque</h2>
      <div className="flex min-h-[140px] overflow-hidden rounded-xl bg-[linear-gradient(120deg,#211528,#17171e)]">
        <div className="grid w-14 shrink-0 place-items-center text-4xl text-[#c66bff]" aria-hidden="true">ϟ</div>
        <div className="min-w-0 flex-1 py-3 pr-3">
          <span className="text-[.65rem] font-semibold tracking-[.1em] text-[#c66bff]">VALORANT</span>
          <h3 className="my-1 text-sm">Ranked - Diamante+</h3>
          <p className="mb-2 text-[.68rem] text-[#c7bddb]">♧ 5/5 jogadores <span className="ml-2">♬ Com voz</span></p>
          <button type="button" disabled aria-label="Lobby cheio" className="block w-full cursor-not-allowed rounded-md bg-[#6c757d] px-3 py-1.5 text-[.72rem] text-white/80">Lobby cheio</button>
        </div>
      </div>
    </section>
  )
}

export default LobbyDestaque
