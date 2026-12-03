import { Link } from 'react-router-dom'
import Footer from '../../components/Footer'
import Sidebar from '../../components/Lobby/Sidebar'
import controle from '../../assets/images/controle.png'
import logoAlternativo from '../../assets/images/logo-squadhub-alternativo.png'
import trofeu from '../../assets/images/trofeu.png'
import verificacao from '../../assets/images/icone-verificado.png'
import './Autenticacao.css'

const RetornoCadastro = () => {
    return (
        <div className="auth-page auth-return-page">
            <Sidebar />
            <div className="auth-layout">
                <main className="auth-return-main">
                    <header className="auth-return-header">
                        <Link to="/" className="auth-return-home"><span aria-hidden="true">←</span>Página inicial</Link>
                    </header>

                    <section className="auth-return-content" aria-labelledby="return-welcome">
                        <h1 id="return-welcome">BEM VINDO AO <span>SQUADHUB</span></h1>
                        <img src={verificacao} alt="Ícone de verificação" className="auth-verification" />
                        <h2>CADASTRO REALIZADO <span>COM<br className="auth-desktop-break" /> SUCESSO</span></h2>
                        <p>Seu perfil foi criado com sucesso. Agora você já pode montar seu squad, encontrar jogadores e acompanhar suas estatísticas em um só lugar.</p>
                        <Link to="/login" className="auth-return-login">IR PARA O LOGIN</Link>
                    </section>

                    <section className="auth-social-proof" aria-label="Benefícios SquadHub">
                        <div>
                            <img src={trofeu} alt="" />
                            <p>Conecte-se com seus amigos</p>
                        </div>
                        <div><img src={logoAlternativo} alt="Logotipo SquadHub" /></div>
                        <div>
                            <img src={controle} alt="" />
                            <p>Evolua no jogo</p>
                        </div>
                    </section>
                </main>
                <Footer />
            </div>
        </div>
    )
}

export default RetornoCadastro
