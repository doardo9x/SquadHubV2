
import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'

// Páginas principais
import LegacyIndexRedirect from './pages/LegacyIndexRedirect'
import Home from './pages/Home'
import Lobby from './pages/Lobby'
import EmBreve from './pages/EmBreve'

// Autenticação
import Login from './pages/Autenticacao/Login'
import Cadastro from './pages/Autenticacao/Cadastro'
import RetornoCadastro from './pages/Autenticacao/RetornoCadastro'

// Sobre
import ConteudoAdicional from './pages/Sobre/ConteudoAdicional'
import InformacoesTecnicas from './pages/Sobre/InformacoesTecnicas'

const legacyRoutes = [
  ['/paginas/lobby/lobby.html', '/lobby'],
  ['/paginas/cadastro/cadastro.html', '/cadastro'],
  ['/paginas/login/login.html', '/login'],
  ['/paginas/retorno-cadastro/retorno-cadastro.html', '/retorno-cadastro'],
  ['/paginas/em-breve/em-breve.html', '/em-breve'],
  ['/paginas/conteudo-adicional/conteudo-adicional.html', '/sobre/conteudo-adicional'],
  ['/paginas/informacoes-tecnicas/informacoes-tecnicas.html', '/sobre/informacoes-tecnicas'],
]

const pageTitles = {
  '/': 'Início | SquadHub',
  '/lobby': 'Lobby | SquadHub',
  '/cadastro': 'Cadastro | SquadHub',
  '/login': 'Login | SquadHub',
  '/retorno-cadastro': 'Retorno Cadastro | SquadHub',
  '/em-breve': 'Página em desenvolvimento | SquadHub',
  '/sobre/conteudo-adicional': 'Conteúdo adicional | SquadHub',
  '/sobre/informacoes-tecnicas': 'Informações técnicas | SquadHub',
}

const PageTitle = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = pageTitles[pathname] || 'SquadHub'
  }, [pathname])

  return null
}

const App = () => {
  return (
    <BrowserRouter>
      <PageTitle />
      <Routes>
        {/* Paginas Principais */}
        <Route path="/" element={<Home />} />
        <Route path="/paginas/inicio/inicio.html" element={<LegacyIndexRedirect />} />
        {legacyRoutes.map(([legacyPath, route]) => (
          <Route key={legacyPath} path={legacyPath} element={<Navigate to={route} replace />} />
        ))}
        <Route path="/lobby" element={<Lobby />} />

        {/* Autenticação */}
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/retorno-cadastro" element={<RetornoCadastro />} />

        {/* Outras páginas */}
        <Route path="/em-breve" element={<EmBreve />} />
        <Route path="/sobre/conteudo-adicional" element={<ConteudoAdicional />} />
        <Route path="/sobre/informacoes-tecnicas" element={<InformacoesTecnicas />} />


      </Routes>
    </BrowserRouter>
  )
}

export default App
