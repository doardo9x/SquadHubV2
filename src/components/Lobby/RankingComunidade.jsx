const jogadores = [
  { nome: 'Player01', vitorias: 15 },
  { nome: 'Player02', vitorias: 12 },
  { nome: 'Player03', vitorias: 8 },
  { nome: 'Player04', vitorias: 5 },
  { nome: 'Player05', vitorias: 2 },
]

const ranking = jogadores
  .map((jogador) => ({ ...jogador, pontos: jogador.vitorias * 100 + 50 }))
  .sort((a, b) => b.pontos - a.pontos)

const formatarPontos = new Intl.NumberFormat('pt-BR')

const RankingComunidade = () => {
  return (
    <section className="h-full rounded-2xl bg-[#17171e] p-4" aria-labelledby="titulo-ranking">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <div><h2 id="titulo-ranking" className="mb-1 text-lg font-medium">Ranking da Comunidade</h2><p className="text-sm text-white/50">Pontuação calculada a partir das vitórias.</p></div>
        <span className="text-xs text-[#c8a9ff]">100 pontos por vitória + 50 iniciais</span>
      </div>
      <ol className="m-0 list-none p-0" aria-label="Jogadores ordenados por pontuação">
        {ranking.map((player, index) => (
          <li key={player.nome} className="flex items-center gap-3 border-b border-[rgba(198,107,255,.16)] py-3 last:border-0">
            <span aria-label={`Posição ${index + 1}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#7724c833] text-sm font-semibold text-[#e2c6ff]">{index + 1}</span>
            <div className="min-w-0 flex-1"><h3 className="text-sm font-medium">{player.nome}</h3><p className="text-sm text-white/50">{player.vitorias} {player.vitorias === 1 ? 'vitória' : 'vitórias'}</p></div>
            <strong className="whitespace-nowrap text-sm text-[#d9b4ff]">{formatarPontos.format(player.pontos)} pts</strong>
          </li>
        ))}
      </ol>
      <p className="mt-2 text-xs text-[#77718f]">Classificação fictícia para demonstração.</p>
    </section>
  )
}

export default RankingComunidade
