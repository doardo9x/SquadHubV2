
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Páginas principais
import Home from './pages/Home'
import Lobby from './pages/Lobby/Lobby'
import EmBreve from './pages/EmBreve'

// Autenticação
import Login from './pages/Autenticacao/Login'
import Cadastro from './pages/Autenticacao/Cadastro'
import RetornoCadastro from './pages/Autenticacao/RetornoCadastro'

// Sobre
import ConteudoAdicional from './pages/Sobre/ConteudoAdicional'
import InformacoesTecnicas from './pages/Sobre/InformacoesTecnicas'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Paginas Principais */}
        <Route path="/" element={<Home />} />
        <Route path="/lobby/lobby" element={<Lobby />} />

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
