import { Link } from 'react-router-dom'
import Sidebar from '../components/Lobby/Sidebar'
import logo from '../assets/images/logo-squadhub.png'
import './EmBreve.css'

const paginasDisponiveis = [
  { label: 'Home', to: '/' },
  { label: 'Cadastro', to: '/cadastro' },
  { label: 'Informações técnicas', to: '/sobre/informacoes-tecnicas' },
  { label: 'Retorno do cadastro', to: '/retorno-cadastro' },
  { label: 'Conteúdo adicional', to: '/sobre/conteudo-adicional' },
]

const EmBreve = () => {
  return (
    <div className="em-breve-page min-h-screen text-white">
      <Sidebar />
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8">
        <section className="em-breve-card relative z-[1] flex w-[min(900px,90%)] flex-col items-center px-6 py-12 text-center sm:px-12 sm:py-[70px]">
          <img className="mb-8 h-auto w-[190px] max-w-[80%] object-contain sm:mb-10" src={logo} alt="Logo do SquadHub" />
          <h1 className="mb-4 max-w-[700px] text-[clamp(2.5rem,6vw,5rem)] font-bold uppercase leading-[.95]">
            Página disponível em breve!
          </h1>
          <nav className="mt-6 flex w-full max-w-[600px] flex-col items-center gap-[18px] border-t border-white/[.08] pt-7" aria-label="Páginas disponíveis">
            <h2 className="mb-1 text-base font-semibold uppercase tracking-[.12em] text-[#c66bff]">
              Páginas disponíveis
            </h2>
            {paginasDisponiveis.map(({ label, to }) => (
              <Link className="em-breve-link flex min-h-[52px] w-full max-w-[420px] items-center justify-center rounded-[10px] px-5 py-3 text-sm font-bold tracking-[.03em] text-white" key={to} to={to}>
                {label}
              </Link>
            ))}
          </nav>
        </section>
      </main>
    </div>
  )
}

export default EmBreve
