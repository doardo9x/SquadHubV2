import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const Sidebar = ({ fixed = false }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navClass = ({ isActive }) => `flex items-center gap-[.7rem] rounded-[.65rem] px-3 py-[.6rem] text-sm transition-colors ${isActive ? 'bg-[#7414c8] text-white' : 'text-[#c5bfdc] hover:bg-[#8e19f622] hover:text-white'}`
  const closeMenu = () => setMobileOpen(false)
  const links = (
    <>
      <NavLink to="/" end onClick={closeMenu} className={navClass}><span className="w-[1.1rem] text-center" aria-hidden="true">⌂</span>Início</NavLink>
      <NavLink to="/lobby" onClick={closeMenu} className={navClass}><span className="w-[1.1rem] text-center" aria-hidden="true">⌘</span>Lobby</NavLink>
      <NavLink to="/em-breve" onClick={closeMenu} className={navClass}><span className="w-[1.1rem] text-center" aria-hidden="true">♧</span><span className="flex flex-col">Grupos<small className="text-white/50">Em breve</small></span></NavLink>
      <NavLink to="/em-breve" onClick={closeMenu} className={navClass}><span className="w-[1.1rem] text-center" aria-hidden="true">⌕</span><span className="flex flex-col">Buscar jogadores<small className="text-white/50">Em breve</small></span></NavLink>
      <NavLink to="/em-breve" onClick={closeMenu} className={navClass}><span className="w-[1.1rem] text-center" aria-hidden="true">⚙</span><span className="flex flex-col">Configurações<small className="text-white/50">Em breve</small></span></NavLink>
    </>
  )

  return (
    <>
      <header className={`sticky top-0 z-[1020] border-b border-[rgba(198,107,255,.16)] bg-[#09090cf2] px-3 py-2 text-white ${fixed ? 'min-[1200px]:hidden' : ''}`}>
        <div className="flex min-h-11 items-center justify-between gap-3">
          <Link to="/" className="flex items-center text-white" aria-label="SquadHub - página inicial"><img className="h-10 w-auto object-contain" src="/imagens/logo-squadhub.png" alt="SquadHub" /></Link>
          <button type="button" aria-expanded={mobileOpen} aria-controls="lobby-mobile-navigation" onClick={() => setMobileOpen((open) => !open)} className="rounded-md border border-white/20 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]">
            <span aria-hidden="true">{mobileOpen ? '×' : '☰'}</span><span className="sr-only">{mobileOpen ? 'Fechar navegação' : 'Abrir navegação'}</span>
          </button>
        </div>
        {mobileOpen && (
          <nav id="lobby-mobile-navigation" className="grid gap-1 border-t border-white/10 py-2" aria-label="Navegação principal">
            {links}
            <p className="px-3 pt-2 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">SOBRE O SQUADHUB</p>
            <NavLink to="/sobre/conteudo-adicional" onClick={closeMenu} className={navClass}><span className="w-[1.1rem] text-center" aria-hidden="true">▤</span>Conteúdo adicional</NavLink>
            <NavLink to="/sobre/informacoes-tecnicas" onClick={closeMenu} className={navClass}><span className="w-[1.1rem] text-center" aria-hidden="true">ⓘ</span>Informações técnicas</NavLink>
            <div className="grid grid-cols-2 gap-2 border-t border-white/10 pt-2">
              <Link to="/cadastro" onClick={closeMenu} className="rounded-lg bg-[#a020f0] px-3 py-2 text-center text-sm hover:bg-[#8a1bd1]">Criar conta</Link>
              <Link to="/login" onClick={closeMenu} className="rounded-lg border border-white/35 px-3 py-2 text-center text-sm hover:bg-[#8e19f622]">Entrar</Link>
            </div>
          </nav>
        )}
      </header>
      {fixed && (
        <aside className="fixed inset-y-0 left-0 z-[1020] hidden w-[220px] flex-col border-r border-[rgba(198,107,255,.16)] bg-[#09090c] p-2 text-white min-[1200px]:flex">
          <Link to="/" className="mb-3 flex shrink-0 flex-col items-center text-white" aria-label="SquadHub"><img className="h-auto w-[84px] max-w-full object-contain p-2" src="/imagens/logo-squadhub.png" alt="SquadHub" /></Link>
          <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(198,107,255,.16)_transparent] [scrollbar-width:thin]" aria-label="Navegação principal">
            <div className="mt-2 flex flex-col gap-2">
              <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">NAVEGAÇÃO</span>
              {links}
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">SOBRE O SQUADHUB</span>
              <NavLink to="/sobre/conteudo-adicional" className={navClass}><span className="w-[1.1rem] text-center" aria-hidden="true">▤</span>Conteúdo adicional</NavLink>
              <NavLink to="/sobre/informacoes-tecnicas" className={navClass}><span className="w-[1.1rem] text-center" aria-hidden="true">ⓘ</span>Informações técnicas</NavLink>
            </div>
          </nav>
          <div className="mt-auto shrink-0 border-t border-white/[.08] px-1 pb-1 pt-4">
            <p className="mb-2 px-2 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">CADASTRO</p>
            <Link to="/cadastro" className="mb-2 flex items-center justify-center gap-2 rounded-lg border border-transparent bg-[#a020f0] px-3 py-2 text-sm text-white transition-colors hover:bg-[#8a1bd1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90"><span aria-hidden="true">＋</span>Criar conta</Link>
            <Link to="/login" className="flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-transparent px-3 py-2 text-sm text-white transition-colors hover:bg-[#8e19f622] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90"><span aria-hidden="true">↪</span>Entrar</Link>
          </div>
        </aside>
      )}
    </>
  )
}

export default Sidebar
