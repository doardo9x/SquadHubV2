import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Sidebar from '../components/Lobby/Sidebar'
import logo from '../assets/images/logo-squadhub.png'

const Home = () => {
    useEffect(() => {
        const canvas = document.querySelector('.ceu-estrelado')
        const context = canvas?.getContext('2d')

        if (!canvas || !context) return undefined

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
        let width = 0
        let height = 0
        let stars = []
        let frame = null
        let active = true

        const draw = () => {
            frame = null
            context.clearRect(0, 0, width, height)

            stars.forEach((star) => {
                if (!reducedMotion.matches) {
                    star.x += star.speedX
                    star.y += star.speedY
                    if (star.x < 0) star.x = width
                    if (star.x > width) star.x = 0
                    if (star.y < 0) star.y = height
                    if (star.y > height) star.y = 0

                    star.opacity += star.variation * star.direction
                    if (star.opacity > 0.9 || star.opacity < 0.2) star.direction *= -1
                }

                context.beginPath()
                context.arc(star.x, star.y, star.size, 0, Math.PI * 2)
                context.fillStyle = `rgba(255, 255, 255, ${star.opacity})`
                context.fill()
            })

            if (active && !document.hidden && !reducedMotion.matches) {
                frame = window.requestAnimationFrame(draw)
            }
        }

        const resize = () => {
            const scale = Math.min(window.devicePixelRatio || 1, 2)
            width = window.innerWidth
            height = window.innerHeight
            canvas.width = width * scale
            canvas.height = height * scale
            context.setTransform(scale, 0, 0, scale, 0, 0)

            const count = width < 480 ? 60 : width < 768 ? 100 : 180
            stars = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 1.1 + 0.4,
                speedX: (Math.random() - 0.5) * 0.25,
                speedY: (Math.random() - 0.5) * 0.25,
                opacity: Math.random() * 0.55 + 0.3,
                variation: Math.random() * 0.004 + 0.001,
                direction: Math.random() < 0.5 ? 1 : -1,
            }))

            if (frame !== null) window.cancelAnimationFrame(frame)
            draw()
        }

        const handleVisibility = () => {
            if (document.hidden && frame !== null) {
                window.cancelAnimationFrame(frame)
                frame = null
            } else if (!document.hidden) {
                draw()
            }
        }

        const handleMotionChange = () => {
            if (frame !== null) window.cancelAnimationFrame(frame)
            frame = null
            draw()
        }

        window.addEventListener('resize', resize)
        document.addEventListener('visibilitychange', handleVisibility)
        reducedMotion.addEventListener('change', handleMotionChange)
        resize()

        return () => {
            active = false
            if (frame !== null) window.cancelAnimationFrame(frame)
            window.removeEventListener('resize', resize)
            document.removeEventListener('visibilitychange', handleVisibility)
            reducedMotion.removeEventListener('change', handleMotionChange)
        }
    }, [])

    return (
        <div className="home-page min-h-screen text-[#f7f4ff]">
            <canvas className="ceu-estrelado pointer-events-none fixed inset-0 z-0 h-full w-full" aria-hidden="true" />
            <Sidebar />
            <div className="relative z-[1] flex min-h-screen flex-col">
                <main className="grid flex-1 place-items-center px-4 py-10 text-center">
                    <section className="mx-auto w-full max-w-[820px]" aria-labelledby="titulo-inicio">
                        <img
                            src={logo}
                            alt="Logo SquadHub"
                            className="mx-auto mb-6 h-auto w-full max-w-[280px]"
                        />
                        <h1 id="titulo-inicio" className="mb-4 text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-tight">
                            SUA PRÓXIMA PARTIDA <span className="text-[#a020f0]">COMEÇA AQUI!</span>
                        </h1>
                        <p className="mx-auto mb-5 max-w-[35rem] leading-relaxed text-[#ccc]">
                            Hub para jogadores encontrarem outras pessoas para jogar, seja para formar equipes ou enfrentar outros players.
                        </p>
                        <div className="hidden text-sm text-[#ddd] lg:block">
                            <p className="mb-2"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#37d987]" />1.284 jogadores online</p>
                            <p><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#37d987]" />247 lobbies disponíveis agora</p>
                        </div>
                        <Link
                            to="/lobby"
                            className="mt-3 inline-flex items-center gap-1 rounded-lg bg-[#a020f0] px-5 py-3 text-white transition-colors hover:bg-[#8a1bd1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]"
                        >
                            Ir para o lobby <span aria-hidden="true">→</span>
                        </Link>
                    </section>
                </main>
                <Footer />
            </div>
        </div>
    )
}

export default Home
