import { useState } from 'react'
import Sidebar from '../components/Lobby/Sidebar'
import Footer from '../components/Footer'
import PainelEntrada from '../components/Lobby/PainelEntrada'
import SecaoJogo from '../components/Lobby/SecaoJogo'
import RankingComunidade from '../components/Lobby/RankingComunidade'
import JogadoresOnline from '../components/Lobby/JogadoresOnline'
import AcoesRapidas from '../components/Lobby/AcoesRapidas'
import LobbyDestaque from '../components/Lobby/LobbyDestaque'

const jogos = [
  {
    id: 'fc',
    nome: 'EA SPORTS FC',
    sigla: 'FC',
    icone: '♧',
    descricao: 'Monte seu time e entre em campo',
    salas: [
      { id: 'fc-elite', nome: 'Rumo ao Elite', jogadores: 4, capacidade: 10, categoria: 'Ranqueado', plataforma: 'PC / Console', participantes: ['J', 'M', 'R'] },
      { id: 'fc-casual', nome: 'Casual / Diversão', jogadores: 7, capacidade: 10, categoria: 'Casual', plataforma: 'PC / Console', participantes: ['A', 'L', 'C'] },
      { id: 'fc-clubs', nome: 'Pro Clubs', jogadores: 3, capacidade: 10, categoria: 'Pro Clubs', plataforma: 'Console', participantes: ['P', 'G', 'T'] },
      { id: 'fc-friends', nome: 'Partida entre amigos', jogadores: 5, capacidade: 10, categoria: 'Casual', plataforma: 'Console', participantes: ['B', 'D', 'V'] },
    ],
  },
  {
    id: 'cs',
    nome: 'Counter-Strike 2',
    sigla: 'CS2',
    icone: '⊕',
    descricao: 'Tática, estratégia e muita ação',
    salas: [
      { id: 'cs-competitive', nome: 'Competitivo', jogadores: 5, capacidade: 10, categoria: 'Ranqueado', plataforma: 'PC', participantes: ['N', 'F', 'R'] },
      { id: 'cs-casual', nome: 'Casual / Diversão', jogadores: 8, capacidade: 10, categoria: 'Casual', plataforma: 'PC', participantes: ['C', 'V', 'J'] },
      { id: 'cs-training', nome: 'Aula / Treino', jogadores: 4, capacidade: 10, categoria: 'Treino', plataforma: 'PC', participantes: ['G', 'H', 'M'] },
    ],
  },
  {
    id: 'valorant',
    nome: 'VALORANT',
    sigla: 'V',
    icone: 'ϟ',
    descricao: 'Coordenação e habilidade em equipe',
    salas: [
      { id: 'valorant-ranked', nome: 'Ranked', jogadores: 6, capacidade: 10, categoria: 'Ranqueado', plataforma: 'PC', participantes: ['A', 'M', 'V'] },
      { id: 'valorant-casual', nome: 'Casual / Diversão', jogadores: 4, capacidade: 10, categoria: 'Casual', plataforma: 'PC', participantes: ['R', 'S', 'T'] },
      { id: 'valorant-training', nome: 'Treino e Evolução', jogadores: 3, capacidade: 10, categoria: 'Treino', plataforma: 'PC', participantes: ['J', 'D', 'L'] },
    ],
  },
]

const Lobby = () => {
  const [search, setSearch] = useState('')
  const [gameFilter, setGameFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [platformFilter, setPlatformFilter] = useState('all')
  const [sort, setSort] = useState('suggested')
  const [joinedRooms, setJoinedRooms] = useState(() => new Set())
  const [joinMessage, setJoinMessage] = useState('')

  const categories = [...new Set(jogos.flatMap((game) => game.salas.map((room) => room.categoria)))].sort()
  const platforms = [...new Set(jogos.flatMap((game) => game.salas.map((room) => room.plataforma)))].sort()

  const query = search.trim().toLocaleLowerCase('pt-BR')
  const visibleGames = jogos
    .filter((game) => gameFilter === 'all' || game.id === gameFilter)
    .map((game) => {
      const salas = game.salas
        .filter((room) => {
          const matchesSearch = !query || [room.nome, game.nome, room.categoria, room.plataforma].some((value) => value.toLocaleLowerCase('pt-BR').includes(query))
          return matchesSearch
            && (categoryFilter === 'all' || room.categoria === categoryFilter)
            && (platformFilter === 'all' || room.plataforma === platformFilter)
        })
        .sort((a, b) => {
          const playersA = a.jogadores + (joinedRooms.has(a.id) ? 1 : 0)
          const playersB = b.jogadores + (joinedRooms.has(b.id) ? 1 : 0)
          if (sort === 'players') return playersB - playersA || a.nome.localeCompare(b.nome, 'pt-BR')
          if (sort === 'spaces') return (b.capacidade - playersB) - (a.capacidade - playersA) || a.nome.localeCompare(b.nome, 'pt-BR')
          if (sort === 'name') return a.nome.localeCompare(b.nome, 'pt-BR')
          return 0
        })
      return { ...game, salas }
    })
    .filter((game) => game.salas.length > 0)

  const toggleJoin = (room) => {
    const alreadyJoined = joinedRooms.has(room.id)
    if (!alreadyJoined && room.jogadores >= room.capacidade) return
    setJoinMessage(alreadyJoined
      ? `Você saiu de ${room.nome}. Esta alteração vale apenas nesta demonstração.`
      : `Entrada demonstrativa em ${room.nome}; nenhuma sala online foi criada ou acessada.`)
    setJoinedRooms((current) => {
      const next = new Set(current)
      if (next.has(room.id)) next.delete(room.id)
      else next.add(room.id)
      return next
    })
  }

  return (
    <div className="lobby-page min-h-screen text-[#f7f4ff]">
      <Sidebar fixed />
      <div className="flex min-h-screen flex-col min-[1200px]:ml-[220px]">
        <main className="w-full flex-1 px-3 py-5 md:px-6 md:py-6">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
            <div className="min-w-0">
              <PainelEntrada />
              <section className="mb-5 rounded-2xl border border-white/[.08] bg-[#17171e] p-3 md:p-4" aria-label="Buscar e filtrar lobbies">
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="sm:col-span-2 xl:col-span-1">
                    <label className="mb-1 block text-xs font-medium text-[#c5bfdc]" htmlFor="lobby-search">Buscar lobbies</label>
                    <input id="lobby-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Nome, jogo ou plataforma" className="min-h-10 w-full rounded-md border border-white/15 bg-[#101015] px-3 text-sm text-white placeholder:text-[#88819e] focus:border-[#c66bff] focus:outline-none focus:ring-2 focus:ring-[#8d19f62e]" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#c5bfdc]" htmlFor="lobby-game">Jogo</label>
                    <select id="lobby-game" value={gameFilter} onChange={(event) => setGameFilter(event.target.value)} className="min-h-10 w-full rounded-md border border-white/15 bg-[#101015] px-3 text-sm text-white focus:border-[#c66bff] focus:outline-none focus:ring-2 focus:ring-[#8d19f62e]">
                      <option value="all">Todos os jogos</option>
                      {jogos.map((game) => <option key={game.id} value={game.id}>{game.nome}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#c5bfdc]" htmlFor="lobby-category">Categoria</label>
                    <select id="lobby-category" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className="min-h-10 w-full rounded-md border border-white/15 bg-[#101015] px-3 text-sm text-white focus:border-[#c66bff] focus:outline-none focus:ring-2 focus:ring-[#8d19f62e]">
                      <option value="all">Todas as categorias</option>
                      {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-[#c5bfdc]" htmlFor="lobby-platform">Plataforma</label>
                    <select id="lobby-platform" value={platformFilter} onChange={(event) => setPlatformFilter(event.target.value)} className="min-h-10 w-full rounded-md border border-white/15 bg-[#101015] px-3 text-sm text-white focus:border-[#c66bff] focus:outline-none focus:ring-2 focus:ring-[#8d19f62e]">
                      <option value="all">Todas as plataformas</option>
                      {platforms.map((platform) => <option key={platform} value={platform}>{platform}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs text-[#aaaaaa]">Salas e participantes são dados estáticos de demonstração.</p>
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-[#c5bfdc]" htmlFor="lobby-sort">Ordenar</label>
                    <select id="lobby-sort" value={sort} onChange={(event) => setSort(event.target.value)} className="min-h-9 rounded-md border border-white/15 bg-[#101015] px-2 text-xs text-white focus:border-[#c66bff] focus:outline-none focus:ring-2 focus:ring-[#8d19f62e]">
                      <option value="suggested">Sugestão</option>
                      <option value="players">Mais jogadores</option>
                      <option value="spaces">Mais vagas</option>
                      <option value="name">Nome</option>
                    </select>
                  </div>
                </div>
              </section>
              <div id="sugestoes" className="mb-3 flex items-end justify-between"><p className="mb-1 text-xs font-semibold uppercase tracking-[.12em] text-[#c66bff]">Lobbies sugeridos</p></div>
              <div aria-live="polite" className="sr-only">{joinMessage || `${visibleGames.reduce((count, game) => count + game.salas.length, 0)} lobbies encontrados.`}</div>
              {visibleGames.length ? (
                visibleGames.map((game) => (
                  <SecaoJogo key={game.id} game={game} joinedRooms={joinedRooms} onToggleJoin={toggleJoin} />
                ))
              ) : (
                <p className="rounded-xl border border-white/10 bg-[#17171e] p-5 text-sm text-[#c5bfdc]">Nenhum lobby corresponde aos filtros. Tente alterar sua busca.</p>
              )}
            </div>
            <aside className="grid content-start grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-1" aria-label="Atividade e ações do lobby">
              <div className="hidden lg:block md:col-span-2 xl:col-span-1"><RankingComunidade /></div>
              <div className="hidden lg:block"><JogadoresOnline /></div>
              <div className="hidden lg:block md:col-span-2 xl:col-span-1"><AcoesRapidas /></div>
              <div className="hidden lg:block"><LobbyDestaque /></div>
            </aside>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default Lobby
