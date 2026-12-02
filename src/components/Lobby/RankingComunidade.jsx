const RankingComunidade = () => {
  return (
    <section className="h-full rounded-2xl bg-[#17171e] p-4" aria-labelledby="titulo-ranking">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <div><h2 id="titulo-ranking" className="mb-1 text-lg font-medium">Ranking da Comunidade</h2><p className="text-sm text-white/50">Pontuação calculada a partir das vitórias.</p></div>
        <span className="text-xs text-[#c8a9ff]">100 pontos por vitória + 50 iniciais</span>
      </div>
      <ol className="m-0 list-none p-0" aria-label="Jogadores ordenados por pontuação">
        <li className="flex items-center gap-3 border-b border-[rgba(198,107,255,.16)] py-3"><span aria-label="Posição 1" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#7724c833] text-sm font-semibold text-[#e2c6ff]">1</span><div className="min-w-0 flex-1"><h3 className="text-sm font-medium">Player01</h3><p className="text-sm text-white/50">15 vitórias</p></div><strong className="whitespace-nowrap text-sm text-[#d9b4ff]">1.550 pts</strong></li>
        <li className="flex items-center gap-3 border-b border-[rgba(198,107,255,.16)] py-3"><span aria-label="Posição 2" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#7724c833] text-sm font-semibold text-[#e2c6ff]">2</span><div className="min-w-0 flex-1"><h3 className="text-sm font-medium">Player02</h3><p className="text-sm text-white/50">12 vitórias</p></div><strong className="whitespace-nowrap text-sm text-[#d9b4ff]">1.250 pts</strong></li>
        <li className="flex items-center gap-3 border-b border-[rgba(198,107,255,.16)] py-3"><span aria-label="Posição 3" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#7724c833] text-sm font-semibold text-[#e2c6ff]">3</span><div className="min-w-0 flex-1"><h3 className="text-sm font-medium">Player03</h3><p className="text-sm text-white/50">8 vitórias</p></div><strong className="whitespace-nowrap text-sm text-[#d9b4ff]">850 pts</strong></li>
        <li className="flex items-center gap-3 border-b border-[rgba(198,107,255,.16)] py-3"><span aria-label="Posição 4" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#7724c833] text-sm font-semibold text-[#e2c6ff]">4</span><div className="min-w-0 flex-1"><h3 className="text-sm font-medium">Player04</h3><p className="text-sm text-white/50">5 vitórias</p></div><strong className="whitespace-nowrap text-sm text-[#d9b4ff]">550 pts</strong></li>
        <li className="flex items-center gap-3 py-3"><span aria-label="Posição 5" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#7724c833] text-sm font-semibold text-[#e2c6ff]">5</span><div className="min-w-0 flex-1"><h3 className="text-sm font-medium">Player05</h3><p className="text-sm text-white/50">2 vitórias</p></div><strong className="whitespace-nowrap text-sm text-[#d9b4ff]">250 pts</strong></li>
      </ol>
    </section>
  )
}

export default RankingComunidade
