import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../../components/Footer'
import Sidebar from '../../components/Lobby/Sidebar'
import cadeado from '../../assets/images/cadeado.svg'
import correio from '../../assets/images/correio.svg'
import logo from '../../assets/images/logo-squadhub.png'
import pessoa from '../../assets/images/pessoa.svg'
import './Autenticacao.css'

const passwordRules = [
    { id: 'length', label: 'Pelo menos 8 caracteres', test: (value) => value.length >= 8 },
    { id: 'uppercase', label: 'Uma letra maiúscula', test: (value) => /[A-Z]/.test(value) },
    { id: 'lowercase', label: 'Uma letra minúscula', test: (value) => /[a-z]/.test(value) },
    { id: 'number', label: 'Um número', test: (value) => /[0-9]/.test(value) },
    { id: 'special', label: 'Um caractere especial', test: (value) => /[^A-Za-z0-9]/.test(value) },
]

const getRegistrationErrors = (fields) => {
    const errors = {}
    if (!fields.username.trim()) errors.username = 'Informe seu nome de usuário.'
    if (!fields.email.trim()) errors.email = 'Informe seu e-mail.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = 'Digite um e-mail válido.'
    if (!fields.password) errors.password = 'Informe uma senha.'
    else if (!passwordRules.every((rule) => rule.test(fields.password))) {
        const unmetRule = passwordRules.find((rule) => !rule.test(fields.password))
        const messages = {
            length: 'Use pelo menos 8 caracteres.',
            uppercase: 'Inclua uma letra maiúscula.',
            lowercase: 'Inclua uma letra minúscula.',
            number: 'Inclua um número.',
            special: 'Inclua um caractere especial.',
        }
        errors.password = messages[unmetRule.id]
    }
    if (!fields.confirmation) errors.confirmation = 'Confirme sua senha.'
    else if (fields.password !== fields.confirmation) errors.confirmation = 'As senhas não coincidem.'
    if (!fields.terms) errors.terms = 'Aceite os termos para continuar.'
    return errors
}

const Cadastro = () => {
    const navigate = useNavigate()
    const [fields, setFields] = useState({
        username: '',
        email: '',
        password: '',
        confirmation: '',
        terms: false,
    })
    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmation, setShowConfirmation] = useState(false)
    const [success, setSuccess] = useState(false)

    const updateField = (event) => {
        const { name, value, checked, type } = event.target
        const updatedFields = { ...fields, [name]: type === 'checkbox' ? checked : value }
        setFields(updatedFields)
        if (submitted) setErrors(getRegistrationErrors(updatedFields))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        setSubmitted(true)
        const nextErrors = getRegistrationErrors(fields)
        setErrors(nextErrors)
        if (Object.keys(nextErrors).length === 0) setSuccess(true)
    }

    const confirmationFeedback = fields.confirmation
        ? !fields.password
            ? { text: 'Digite a senha acima primeiro.', valid: false }
            : fields.password === fields.confirmation
                ? { text: '✓ As senhas coincidem.', valid: true }
                : { text: '✕ As senhas não coincidem.', valid: false }
        : null

    return (
        <div className="auth-page">
            <Sidebar />
            <div className="auth-layout">
                <main className="auth-main">
                    <section className="auth-intro" aria-labelledby="cadastro-welcome">
                        <img src={logo} alt="SquadHub" className="auth-logo" />
                        <h1 id="cadastro-welcome">BEM-VINDO!</h1>
                        <p>ENCONTRE JOGADORES, FORME SQUAD<br className="auth-desktop-break" /> E EVOLUA NO JOGO.</p>
                    </section>

                    <section className="auth-form-section" aria-labelledby="cadastro-title">
                        <form className="auth-form" noValidate onSubmit={handleSubmit}>
                            <header className="auth-form-heading">
                                <h2 id="cadastro-title">CRIE SUA <span>CONTA</span></h2>
                                <p>DÊ O PRIMEIRO PASSO PARA FAZER PARTE DO SQUADHUB</p>
                            </header>

                            <div className="auth-field">
                                <label htmlFor="cadastro-usuario"><img src={pessoa} alt="" />NOME DE USUÁRIO</label>
                                <input
                                    id="cadastro-usuario"
                                    name="username"
                                    type="text"
                                    autoComplete="username"
                                    placeholder="DIGITE SEU NOME DE USUÁRIO"
                                    value={fields.username}
                                    onChange={updateField}
                                    aria-invalid={Boolean(errors.username)}
                                    aria-describedby={errors.username ? 'cadastro-usuario-error' : undefined}
                                />
                                {errors.username && <span className="auth-error" id="cadastro-usuario-error">{errors.username}</span>}
                            </div>

                            <div className="auth-field">
                                <label htmlFor="cadastro-email"><img src={correio} alt="" />EMAIL</label>
                                <input
                                    id="cadastro-email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="DIGITE SEU EMAIL"
                                    value={fields.email}
                                    onChange={updateField}
                                    aria-invalid={Boolean(errors.email)}
                                    aria-describedby={errors.email ? 'cadastro-email-error' : undefined}
                                />
                                {errors.email && <span className="auth-error" id="cadastro-email-error">{errors.email}</span>}
                            </div>

                            <div className="auth-field">
                                <label htmlFor="cadastro-senha"><img src={cadeado} alt="" />SENHA</label>
                                <div className="auth-password-wrap">
                                    <input
                                        id="cadastro-senha"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete="new-password"
                                        placeholder="DIGITE SUA SENHA"
                                        value={fields.password}
                                        onChange={updateField}
                                        aria-invalid={Boolean(errors.password)}
                                        aria-describedby="cadastro-requisitos"
                                    />
                                    <button
                                        type="button"
                                        className="auth-eye"
                                        aria-label={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                                        aria-pressed={showPassword}
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? '◉' : '◎'}
                                    </button>
                                </div>
                                {errors.password && <span className="auth-error">{errors.password}</span>}
                                <div id="cadastro-requisitos" className={`auth-password-rules${fields.password ? ' is-visible' : ''}`}>
                                    <p>Sua senha deve ter:</p>
                                    <ul>
                                        {passwordRules.map((rule) => {
                                            const valid = rule.test(fields.password)
                                            return (
                                                <li key={rule.id} className={valid ? 'is-valid' : ''}>
                                                    <span aria-hidden="true">✓</span>{rule.label}
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </div>
                            </div>

                            <div className="auth-field">
                                <label htmlFor="cadastro-confirmacao"><img src={cadeado} alt="" />CONFIRMAR SENHA</label>
                                <div className="auth-password-wrap">
                                    <input
                                        id="cadastro-confirmacao"
                                        name="confirmation"
                                        type={showConfirmation ? 'text' : 'password'}
                                        autoComplete="new-password"
                                        placeholder="CONFIRME SUA SENHA"
                                        value={fields.confirmation}
                                        onChange={updateField}
                                        aria-invalid={Boolean(errors.confirmation)}
                                        aria-describedby={confirmationFeedback ? 'cadastro-confirmacao-feedback' : undefined}
                                    />
                                    <button
                                        type="button"
                                        className="auth-eye"
                                        aria-label={showConfirmation ? 'Ocultar confirmação da senha' : 'Exibir confirmação da senha'}
                                        aria-pressed={showConfirmation}
                                        onClick={() => setShowConfirmation(!showConfirmation)}
                                    >
                                        {showConfirmation ? '◉' : '◎'}
                                    </button>
                                </div>
                                {confirmationFeedback && (
                                    <p
                                        id="cadastro-confirmacao-feedback"
                                        className={`auth-match-feedback${confirmationFeedback.valid ? ' is-valid' : ' is-invalid'}`}
                                        aria-live="polite"
                                    >
                                        {confirmationFeedback.text}
                                    </p>
                                )}
                                {errors.confirmation && !confirmationFeedback && <span className="auth-error">{errors.confirmation}</span>}
                            </div>

                            <div className="auth-terms">
                                <input
                                    id="cadastro-termos"
                                    name="terms"
                                    type="checkbox"
                                    checked={fields.terms}
                                    onChange={updateField}
                                    aria-invalid={Boolean(errors.terms)}
                                />
                                <label htmlFor="cadastro-termos">EU ACEITO OS TERMOS DE USO E A POLÍTICA DE PRIVACIDADE.</label>
                            </div>
                            {errors.terms && <span className="auth-error auth-terms-error">{errors.terms}</span>}

                            <button type="submit" className="auth-submit">CRIAR CONTA <span aria-hidden="true">→</span></button>
                        </form>
                    </section>
                </main>
                <Footer />
            </div>

            {success && (
                <div className="auth-dialog-backdrop">
                    <section className="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="cadastro-success-title">
                        <span className="auth-dialog-icon" aria-hidden="true">✓</span>
                        <h2 id="cadastro-success-title">Cadastro concluído!</h2>
                        <p>Sua conta de demonstração está pronta.</p>
                        <button type="button" className="auth-submit" onClick={() => navigate('/login')}>Login</button>
                    </section>
                </div>
            )}
        </div>
    )
}

export default Cadastro
