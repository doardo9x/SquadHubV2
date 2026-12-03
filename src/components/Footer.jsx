const Footer = () => {
    return (
        <footer className="w-full px-5 py-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
                <div className="text-center md:text-left">
                    <strong>SquadHub</strong>
                    <p className="mb-0 text-white/60">
                        Encontre sua squad. Jogue junto.
                    </p>
                </div>

                <p className="mb-0 text-white/60">
                    Projeto FIAP · 2026
                </p>
            </div>
        </footer>
    )
}

export default Footer
