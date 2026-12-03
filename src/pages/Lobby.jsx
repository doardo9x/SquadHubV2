import Sidebar from '../components/Lobby/Sidebar'
import Footer from '../components/Footer'
import AreaBuscarCodigo from '../components/Lobby/AreaBuscarCodigo'
import SecaoJogo from '../components/Lobby/SecaoJogo'
import RankingComunidade from '../components/Lobby/RankingComunidade'
import JogadoresOnline from '../components/Lobby/JogadoresOnline'
import AcoesRapidas from '../components/Lobby/AcoesRapidas'


const Lobby = () => {
  return (

    <div className="min-h-screen bg-[radial-gradient(circle_at_100%_50%,rgba(153,30,197,.22),transparent_55%),radial-gradient(circle_at_0_100%,rgba(120,15,170,.16),transparent_40%),#0b0b0f] text-[#f7f4ff]">

      {/* menu lateral fixo*/}
      <Sidebar />


      <div className="flex min-h-screen flex-col xl:ml-[220px]">

        <main className="w-full flex-1 px-3 py-6 md:px-6 bg-[#0b0b0f]">
          <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">

            {/* Centro da pagina */}
            <div className="min-w-0">

              <AreaBuscarCodigo />

              <div id="sugestoes" className="mb-3 flex items-end justify-between"><p className="mb-1 text-xs font-semibold uppercase tracking-[.12em] text-[#c66bff]">Lobbies sugeridos</p></div>

              <SecaoJogo />

            </div>

            {/* Lateral Esquerda */}
            <aside className="grid content-start grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-1" aria-label="Atividade e ações do lobby">

              <div className="hidden lg:block md:col-span-2 xl:col-span-1">
                <RankingComunidade />
              </div>

              <div className="hidden lg:block">
                <JogadoresOnline />
              </div>

              <div className="hidden lg:block md:col-span-2 xl:col-span-1">
                <AcoesRapidas />
              </div>
            </aside>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default Lobby
