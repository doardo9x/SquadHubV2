import { Link } from 'react-router-dom'

const jogadores = [
  { nome: 'zNinja', inicial: 'Z', status: 'Jogando CS2', avatar: 'bg-[linear-gradient(135deg,#236a73,#1b273f)]', icone: '⊕' },
  { nome: 'Lukz', inicial: 'L', status: 'No lobby - EA FC', avatar: 'bg-[linear-gradient(135deg,#6d42a0,#25223c)]', icone: '⌘' },
  { nome: 'M4thz', inicial: 'M', status: 'Jogando Valorant', avatar: 'bg-[linear-gradient(135deg,#a33a51,#292139)]', icone: 'ϟ' },
  { nome: 'CarolFPS', inicial: 'C', status: 'Online agora', avatar: 'bg-[linear-gradient(135deg,#28765b,#20283c)]', icone: '+' },
  { nome: 'iTzGabs', inicial: 'G', status: 'No lobby - CS2', avatar: 'bg-[linear-gradient(135deg,#9a642d,#282039)]', icone: '⊕' },
]

const JogadoresOnline = () => {
  return (
    <section className="h-full rounded-2xl bg-[#17171e] p-4" aria-labelledby="titulo-jogadores-online">
      <div className="mb-4 flex items-center justify-between"><h2 id="titulo-jogadores-online" className="flex items-center gap-2 text-base font-medium"><span className="h-2 w-2 rounded-full bg-[#4ce39b] shadow-[0_0_9px_#4ce39b99]" aria-hidden="true" />Jogadores online</h2><span className="text-sm text-[#bdb5d7]">128</span></div>
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        {jogadores.map((player) => (
          <li key={player.nome} className="flex min-w-0 items-center gap-[.6rem]">
            <span className={`grid h-[2.15rem] w-[2.15rem] shrink-0 place-items-center rounded-full text-xs font-semibold ${player.avatar}`} aria-hidden="true">{player.inicial}</span>
            <span className="flex min-w-0 flex-1 flex-col leading-[1.35]"><strong className="text-[.8rem] font-medium">{player.nome}</strong><span className="truncate text-[.68rem] text-[#aaaaaa]">{player.status}</span></span>
            <span className="text-base text-[#b8a0e7]" aria-hidden="true">{player.icone}</span>
          </li>
        ))}
      </ul>
      <Link to="/em-breve" className="mt-3 inline-flex items-center gap-1 text-[.8rem] text-[#c8a9ff] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c66bff]">Jogadores em breve <span aria-hidden="true">›</span></Link>
      <p className="mt-2 text-xs text-[#77718f]">Perfis e presença são dados fictícios.</p>
    </section>
  )
}

export default JogadoresOnline
