import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoSquadHub from '../assets/images/logo-squadhub.png'

const linksNavegacao = [
  { icone: 'inicio', texto: 'Início', destino: '/' },
  { icone: 'lobby', texto: 'Lobby', destino: '/lobby' },
  { icone: 'grupos', texto: 'Grupos', complemento: 'Em breve', destino: '/em-breve' },
  { icone: 'buscar', texto: 'Buscar jogadores', complemento: 'Em breve', destino: '/em-breve' },
  { icone: 'configuracoes', texto: 'Configurações', complemento: 'Em breve', destino: '/em-breve' },
]

const linksSobre = [
  { icone: 'conteudo', texto: 'Conteúdo adicional', destino: '/sobre/conteudo-adicional' },
  { icone: 'informacoes', texto: 'Informações técnicas', destino: '/sobre/informacoes-tecnicas' },
]

function IconeMenu({ nome }) {
  const caminhos = {
    inicio: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    lobby: <><path d="M6 8h12a3 3 0 0 1 2.9 3.8l-1.1 4a2.5 2.5 0 0 1-4.2 1.1L14 15h-4l-1.6 1.9a2.5 2.5 0 0 1-4.2-1.1l-1.1-4A3 3 0 0 1 6 8Z" /><path d="M7 10v4m-2-2h4m7-1h.01M18 13h.01" /></>,
    grupos: <><circle cx="9" cy="8" r="3" /><path d="M3 19v-1a6 6 0 0 1 12 0v1M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 4 5" /></>,
    buscar: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></>,
    configuracoes: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.2 1-1.5 2.6-1.5-.6a8 8 0 0 1-1.7 1l-.2 1.6h-3l-.3-1.6a8 8 0 0 1-1.7-1l-1.5.6-1.5-2.6 1.3-1.1a7 7 0 0 1 0-2l-1.3-1.1 1.5-2.6 1.5.6a8 8 0 0 1 1.7-1l.3-1.6h3l.2 1.6a8 8 0 0 1 1.7 1l1.5-.6 1.5 2.6-1.3 1.1a7 7 0 0 1 0 2Z" /></>,
    conteudo: <><path d="M5 3h10l4 4v14H5z" /><path d="M14 3v5h5M8 12h8M8 16h8" /></>,
    informacoes: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
    cadastro: <><circle cx="9" cy="7" r="4" /><path d="M2 21v-2a7 7 0 0 1 14 0v2m3-11v6m-3-3h6" /></>,
    entrar: <><path d="M10 5 5 10l5 5M5 10h10a4 4 0 0 1 4 4v2" /></>,
  }

  return <svg className="h-[1.1rem] w-[1.1rem] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{caminhos[nome]}</svg>
}

function SideBarGeral() {
  const [aberto, setAberto] = useState(false)
  const localizacao = useLocation()

  useEffect(() => {
    setAberto(false)
  }, [localizacao.pathname])

  useEffect(() => {
    if (!aberto) return undefined

    const fecharComEscape = (evento) => {
      if (evento.key === 'Escape') setAberto(false)
    }

    window.addEventListener('keydown', fecharComEscape)
    return () => window.removeEventListener('keydown', fecharComEscape)
  }, [aberto])

  const linkClasses = (destino) =>
    `flex min-h-10 items-center gap-3 rounded-[.65rem] px-3 py-[.6rem] text-sm transition-colors ${
      destino !== '/em-breve' && localizacao.pathname === destino
        ? 'bg-[#7414c8] text-white'
        : 'text-[#c5bfdc] hover:bg-[#8e19f622] hover:text-white'
    }`

  return (
    <>
      <button
        type="button"
        className="fixed left-4 top-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#212529] text-white shadow-sm transition-colors hover:bg-[#343a40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]"
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={aberto}
        aria-controls="sidebar-geral"
        onClick={() => setAberto((estado) => !estado)}
      >
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {aberto
            ? <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            : <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
        </svg>
      </button>

      {aberto && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 cursor-default bg-black/60"
            aria-label="Fechar menu"
            onClick={() => setAberto(false)}
          />
          <aside
            id="sidebar-geral"
            className="fixed inset-y-0 left-0 z-50 flex h-screen w-[220px] flex-col border-r border-[rgba(198,107,255,.16)] bg-[#09090c] p-2 text-white shadow-2xl"
            aria-label="Menu principal"
          >
            <div className="relative mb-3 flex shrink-0 justify-center">
              <Link to="/" className="flex flex-col items-center text-white" aria-label="SquadHub, página inicial" onClick={() => setAberto(false)}>
                <img className="h-auto w-[84px] max-w-full object-contain p-2" src={logoSquadHub} alt="SquadHub" />
              </Link>
              <button
                type="button"
                className="absolute right-0 top-1 inline-flex h-8 w-8 items-center justify-center rounded text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]"
                aria-label="Fechar menu"
                onClick={(evento) => {
                  evento.preventDefault()
                  evento.stopPropagation()
                  setAberto(false)
                }}
              >
                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </button>
            </div>
            <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(198,107,255,.16)_transparent] [scrollbar-width:thin]" aria-label="Navegação principal">
              <div className="mt-2 flex flex-col gap-2">
                <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">NAVEGAÇÃO</span>
                {linksNavegacao.map(({ icone, texto, complemento, destino }) => (
                  <Link key={texto} to={destino} className={linkClasses(destino)} onClick={() => setAberto(false)}>
                    <IconeMenu nome={icone} />
                    <span className="flex min-w-0 flex-col">{texto}{complemento && <small className="text-white/50">{complemento}</small>}</span>
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <span className="block px-3 py-1 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">SOBRE O SQUADHUB</span>
                {linksSobre.map(({ icone, texto, destino }) => (
                  <Link key={destino} to={destino} className={linkClasses(destino)} onClick={() => setAberto(false)}><IconeMenu nome={icone} />{texto}</Link>
                ))}
              </div>
            </nav>
            <div className="mt-auto shrink-0 border-t border-white/[.08] px-1 pb-1 pt-4">
              <p className="mb-2 px-2 text-[.65rem] font-semibold tracking-[.1em] text-[#aaaaaa]">CADASTRO</p>
              <Link to="/cadastro" onClick={() => setAberto(false)} className="relative mb-2 flex w-full items-center justify-center rounded-lg border border-transparent bg-[#a020f0] px-3 py-2 text-sm text-white transition-colors hover:bg-[#8a1bd1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90">
                <span className="absolute left-3 flex items-center"><IconeMenu nome="cadastro" /></span>
                <span className="w-full text-center">Criar conta</span>
              </Link>
              <Link to="/login" onClick={() => setAberto(false)} className="relative flex w-full items-center justify-center rounded-lg border border-white/35 bg-transparent px-3 py-2 text-sm text-white transition-colors hover:bg-[#8e19f622] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff] active:brightness-90">
                <span className="absolute left-3 flex items-center"><IconeMenu nome="entrar" /></span>
                <span className="w-full text-center">Entrar</span>
              </Link>
            </div>
          </aside>
        </>
      )}
    </>
  )
}

export default SideBarGeral
