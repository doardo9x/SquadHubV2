import { Link } from 'react-router-dom'
import logoSquadHub from '../assets/images/logo-squadhub.png'

const Header = ({ children, mostrarLogo = true }) => (
  <header className="fixed inset-x-0 top-0 z-40 flex h-14 justify-center border-b border-white/[.08] bg-[#0b0b0f]/70 px-4 sm:h-16">
    {children}
    {mostrarLogo && (
      <Link to="/" aria-label="SquadHub, página inicial" className="flex items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c66bff]">
        <img className="h-auto max-h-10 w-20 object-contain sm:max-h-12 sm:w-28" src={logoSquadHub} alt="SquadHub" />
      </Link>
    )}
  </header>
)

export default Header
