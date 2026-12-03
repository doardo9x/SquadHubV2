import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Footer from '../../components/Footer'
import Sidebar from '../../components/Lobby/Sidebar'
import cadeado from '../../assets/images/cadeado.svg'
import correio from '../../assets/images/correio.svg'
import logo from '../../assets/images/logo-squadhub.png'
import './Autenticacao.css'

const Login = () => {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState({})
    const [loginError, setLoginError] = useState('')
    const [submitted, setSubmitted] = useState(false)

    const validate = (nextEmail, nextPassword) => {
        const nextErrors = {}
        if (!nextEmail.trim()) nextErrors.email = 'Informe seu e-mail.'
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) nextErrors.email = 'Digite um e-mail válido.'
        if (!nextPassword) nextErrors.password = 'Informe sua senha.'
        return nextErrors
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        setSubmitted(true)
        const nextErrors = validate(email, password)
        setErrors(nextErrors)
        setLoginError('')
        if (Object.keys(nextErrors).length > 0) return

        if (email === 'admin@squadhub.com.br' && password === 'SquadHub123!') {
            navigate('/')
        } else {
            setLoginError('E-mail ou senha incorretos.')
        }
    }

    const updateEmail = (event) => {
        const value = event.target.value
        setEmail(value)
        setLoginError('')
        if (submitted) setErrors(validate(value, password))
    }

    const updatePassword = (event) => {
        const value = event.target.value
        setPassword(value)
        setLoginError('')
        if (submitted) setErrors(validate(email, value))
    }

    return (
        <div className="auth-page">
            <Sidebar />
            <div className="auth-layout">
                <main className="auth-main">
                    <section className="auth-intro" aria-labelledby="login-welcome">
                        <img src={logo} alt="SquadHub" className="auth-logo" />
                        <h1 id="login-welcome">BEM-VINDO DE VOLTA!</h1>
                        <p>ENCONTRE SEU SQUAD E VOLTE A JOGAR.</p>
                    </section>

                    <section className="auth-form-section" aria-labelledby="login-title">
                        <form className="auth-form" noValidate onSubmit={handleSubmit}>
                            <header className="auth-form-heading">
                                <h2 id="login-title">ACESSE SUA <span>CONTA</span></h2>
                                <p>ENTRE PARA ENCONTRAR SEU PRÓXIMO SQUAD.</p>
                            </header>

                            <div className="auth-field">
                                <label htmlFor="login-email"><img src={correio} alt="" />EMAIL</label>
                                <input
                                    id="login-email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="DIGITE SEU EMAIL"
                                    value={email}
                                    onChange={updateEmail}
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? 'login-email-error' : undefined}
                                />
                                {errors.email && <span className="auth-error" id="login-email-error">{errors.email}</span>}
                            </div>

                            <div className="auth-field auth-login-password">
                                <label htmlFor="login-password"><img src={cadeado} alt="" />SENHA</label>
                                <input
                                    id="login-password"
                                    type="password"
                                    autoComplete="current-password"
                                    placeholder="DIGITE SUA SENHA"
                                    value={password}
                                    onChange={updatePassword}
                                    aria-invalid={Boolean(errors.password)}
                                    aria-describedby={errors.password ? 'login-password-error' : undefined}
                                />
                                {errors.password && <span className="auth-error" id="login-password-error">{errors.password}</span>}
                            </div>

                            <div className="auth-forgot">
                                <Link to="/em-breve">Esqueceu sua senha?</Link>
                            </div>

                            {loginError && <p className="auth-login-error" role="alert">{loginError}</p>}
                            <button type="submit" className="auth-submit">ENTRAR</button>
                            <p className="auth-signup">Ainda não tem uma conta? <Link to="/cadastro">Criar conta</Link></p>
                        </form>
                    </section>
                </main>
                <Footer />
            </div>
        </div>
    )
}

export default Login
