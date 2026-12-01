import React from 'react'

const Sidebar = () => {
  return (
    <aside className="fixed inset-y-0 left-0 z-[1020] hidden w-[220px] flex-col border-r border-[rgba(198,107,255,.16)] bg-[#09090c] p-2 text-white xl:flex">
      <a href="/" className="mb-3 flex shrink-0 flex-col items-center text-white" aria-label="SquadHub">
        <img className="h-auto w-[84px] max-w-full object-contain p-2" src="/imagens/logo-squadhub.png" alt="SquadHub" />
      </a>

      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(198,107,255,.16)_transparent] [scrollbar-width:thin]" aria-label="Navegação principal">
        <div className="mt-2 flex flex-col gap-2">
          <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">NAVEGAÇÃO</span>
          <a href="/" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white focus-visible:outline-2 focus-visible:outline-[#c66bff]">
            <svg className="w-[1.1rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v11h14V9M9 20v-6h6v6" /></svg>Início
          </a>
          <a href="/lobby" aria-current="page" className="flex items-center gap-[.7rem] rounded-[.65rem] bg-[#7414c8] px-3 py-[.6rem] text-sm text-white transition-colors hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[#c66bff]">
            <svg className="w-[1.1rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M6 12h4m-2-2v4m7-1h.01M18 11h.01M6.5 7h11a4 4 0 0 1 3.8 5.2l-1.1 3.7a2 2 0 0 1-3.2 1l-2.2-1.7h-5.6L7 16.9a2 2 0 0 1-3.2-1l-1.1-3.7A4 4 0 0 1 6.5 7Z" /></svg>Lobby
          </a>
          <a href="/em-breve" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white focus-visible:outline-2 focus-visible:outline-[#c66bff]">
            <svg className="w-[1.1rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm6-7.8a4 4 0 0 1 0 7.6M20 15a4 4 0 0 1 2 3.5V21" /></svg>
            <span className="flex flex-col">Grupos<small className="text-white/50">Em breve</small></span>
          </a>
          <a href="/em-breve" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white focus-visible:outline-2 focus-visible:outline-[#c66bff]">
            <svg className="w-[1.1rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
            <span className="flex flex-col">Buscar jogadores<small className="text-white/50">Em breve</small></span>
          </a>
          <a href="/em-breve" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white focus-visible:outline-2 focus-visible:outline-[#c66bff]">
            <svg className="w-[1.1rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="m19 13 2 1.5-1.5 2.6-2.3-.8a7 7 0 0 1-2 1.1L15 20h-3l-.4-2.6a7 7 0 0 1-2-1.1l-2.3.8-1.5-2.6 2-1.5a7 7 0 0 1 0-2l-2-1.5 1.5-2.6 2.3.8a7 7 0 0 1 2-1.1L12 4h3l.4 2.6a7 7 0 0 1 2 1.1l2.3-.8 1.5 2.6-2 1.5a7 7 0 0 1-.2 2Z" transform="translate(-1 -1)" /></svg>
            <span className="flex flex-col">Configurações<small className="text-white/50">Em breve</small></span>
          </a>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">SOBRE O SQUADHUB</span>
          <a href="/sobre/conteudo-adicional" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white focus-visible:outline-2 focus-visible:outline-[#c66bff]">
            <svg className="w-[1.1rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 3h12a2 2 0 0 1 2 2v16H7a3 3 0 0 1-3-3V5a2 2 0 0 1 1-2Z" /><path d="M4 18a3 3 0 0 1 3-3h12M8 7h7m-7 4h7" /></svg>Conteúdo adicional
          </a>
          <a href="/sobre/informacoes-tecnicas" className="flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm text-[#c5bfdc] transition-colors hover:bg-[#8e19f622] hover:text-white focus-visible:outline-2 focus-visible:outline-[#c66bff]">
            <svg className="w-[1.1rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-9h.01" /></svg>Informações técnicas
          </a>
        </div>
      </nav>

      <div className="mt-auto shrink-0 border-t border-white/[.08] px-1 pb-1 pt-4">
        <p className="mb-2 px-2 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">CADASTRO</p>
        <a href="/cadastro" className="mb-2 flex items-center justify-center gap-2 rounded-lg border border-transparent bg-[#a020f0] px-3 py-2 text-sm text-white transition-colors hover:bg-[#8a1bd1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5v14m-7-7h14" /></svg>Criar conta
        </a>
        <a href="/login" className="flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-transparent px-3 py-2 text-sm text-white transition-colors hover:bg-[#8e19f622] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M10 17l5-5-5-5m5 5H3" /><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" /></svg>Entrar
        </a>
      </div>
    </aside>
  )
}

export default Sidebar
