const classeCartao = 'flex h-[340px] flex-col overflow-hidden rounded-[18px] border border-white/[.08] bg-[#17171e] p-6 text-white sm:h-[280px]'

function FuncionalidadeImplementadaCard({ funcionalidade, numero }) {
  return (
    <article className="revelar-ao-rolar">
      <div className={`${classeCartao} text-center`}>
        <span className="flex h-5 shrink-0 items-center justify-center text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">{numero}</span>
        <p className="mt-2 mb-0 flex h-5 shrink-0 items-center justify-center text-sm text-[#b47cff]">{funcionalidade.tipo}</p>
        <h3 className="mt-3 mb-0 flex h-14 shrink-0 items-center justify-center overflow-hidden text-lg font-medium">{funcionalidade.nome}</h3>
        <p className="mt-2 mb-0 min-h-0 flex-1 overflow-y-auto leading-[1.7] text-[#c4c4ce]">{funcionalidade.descricao}</p>
      </div>
    </article>
  )
}

export default FuncionalidadeImplementadaCard
