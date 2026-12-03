import { useEffect, useState } from 'react'
import SideBarGeral from '../../components/SideBarGeral'
import Footer from '../../components/Footer'

const classeCartao = 'h-full rounded-2xl border border-white/[.08] bg-[#17171e] p-5 text-white sm:p-6'
const classeDescricao = 'mb-0 leading-[1.7] text-[#c4c4ce]'

function IconeTecnico({ nome }) {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[rgba(139,61,255,.12)] text-[#b47cff]">
      <span className="text-sm font-semibold" aria-hidden="true">{nome.slice(0, 2).toUpperCase()}</span>
    </span>
  )
}

function Aviso({ children, className = '' }) {
  return (
    <div className={`flex items-start gap-3 rounded-xl border border-[rgba(198,107,255,.25)] bg-[rgba(139,61,255,.12)] p-4 text-[#e9d5ff] ${className}`} role="note">
      <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" />
      </svg>
      <span>{children}</span>
    </div>
  )
}

function CabecalhoSecao({ rotulo, titulo, descricao, id }) {
  return (
    <div className="mb-6">
      <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">{rotulo}</span>
      <h2 id={id} className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">{titulo}</h2>
      {descricao && <p className="mb-0 text-[#c4c4ce]">{descricao}</p>}
    </div>
  )
}

const InformacoesTecnicas = () => {
  const [tecnologias, setTecnologias] = useState([])

  useEffect(() => {
    const buscarTecnologias = async () => {
      const resposta = await fetch('/data/TecnologiasUtilizadas.json')
      const dados = await resposta.json()
      setTecnologias(dados.tecnologias)
    }

    buscarTecnologias()
  }, [])

  return (
    <div className="min-h-screen bg-[#0b0b0f] font-sans leading-[1.6] text-white">
      <SideBarGeral />

      <main className="mx-auto w-full max-w-[1140px] animate-lobby-entrada px-4 motion-reduce:animate-none">
        <section className="py-12 revelar-ao-rolar" aria-labelledby="titulo-informacoes-tecnicas">
          <div className="py-4 lg:py-8">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">DESENVOLVIMENTO</span>
            <h1 id="titulo-informacoes-tecnicas" className="mt-2 mb-3 text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1]">
              INFORMAÇÕES <span className="text-[#c66bff]">TÉCNICAS</span>
            </h1>
            <p className="mb-0 max-w-[850px] text-lg leading-[1.6] text-[#c4c4ce]">
              Conheça como o SquadHub foi estruturado, quais tecnologias utiliza e o que o protótipo já demonstra.
            </p>
          </div>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="sobre-projeto-titulo">
          <CabecalhoSecao rotulo="VISÃO GERAL" titulo="Sobre o projeto" id="sobre-projeto-titulo" />
          <div className="max-w-[850px] space-y-4 text-white">
            <p className="mb-0">O SquadHub é uma plataforma que busca aproximar jogadores, facilitar a formação de equipes e organizar lobbies para partidas online.</p>
            <p className="mb-0">A proposta é reunir em uma interface os espaços para explorar salas e conhecer a ideia de uma comunidade gamer. Esta versão apresenta a estrutura visual e interações frontend demonstrativas.</p>
          </div>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="tecnologias-titulo">
          <CabecalhoSecao rotulo="FERRAMENTAS" titulo="Tecnologias utilizadas" id="tecnologias-titulo" />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {tecnologias.map((tecnologia) => (
              <article key={tecnologia.nome} className="revelar-ao-rolar">
                <div className={`${classeCartao} flex gap-3`}>
                  <IconeTecnico nome={tecnologia.nome} />
                  <div>
                    <h3 className="mt-1 mb-1 text-xl font-medium">{tecnologia.nome}</h3>
                    {tecnologia.categoria && <p className="mb-2 text-sm text-[#b47cff]">{tecnologia.categoria}</p>}
                    {tecnologia.versao && <p className="mb-2 text-sm text-white/60">Versão {tecnologia.versao}</p>}
                    <p className={classeDescricao}>{tecnologia.descricao}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="estrutura-titulo">
          <CabecalhoSecao rotulo="ARQUITETURA" titulo="Organização dos arquivos" descricao="As pastas separam páginas, recursos compartilhados e partes específicas da experiência." id="estrutura-titulo" />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            <article className="revelar-ao-rolar"><div className={`${classeCartao} border-l-[3px] border-l-[#8b3dff]`}><strong className="font-mono text-[#d8b4fe]">paginas/</strong><p className="mt-2 mb-0 text-[#c4c4ce]">Reúne as páginas HTML do projeto e seus recursos específicos.</p></div></article>
            <article className="revelar-ao-rolar"><div className={`${classeCartao} border-l-[3px] border-l-[#8b3dff]`}><strong className="font-mono text-[#d8b4fe]">componentes/</strong><p className="mt-2 mb-0 text-[#c4c4ce]">Contém scripts e estilos compartilhados, como menu lateral, cabeçalho e rodapé.</p></div></article>
            <article className="revelar-ao-rolar"><div className={`${classeCartao} border-l-[3px] border-l-[#8b3dff]`}><strong className="font-mono text-[#d8b4fe]">estilos/</strong><p className="mt-2 mb-0 text-[#c4c4ce]">Guarda estilos globais e variáveis visuais reutilizadas pelas páginas.</p></div></article>
            <article className="revelar-ao-rolar"><div className={`${classeCartao} border-l-[3px] border-l-[#8b3dff]`}><strong className="font-mono text-[#d8b4fe]">imagens/</strong><p className="mt-2 mb-0 text-[#c4c4ce]">Armazena imagens do projeto, incluindo a marca usada na navegação.</p></div></article>
            <article className="revelar-ao-rolar"><div className={`${classeCartao} border-l-[3px] border-l-[#8b3dff]`}><strong className="font-mono text-[#d8b4fe]">paginas/lobby/dados/</strong><p className="mt-2 mb-0 text-[#c4c4ce]">Mantém separados os dados demonstrativos de salas, jogadores e ranking.</p></div></article>
            <article className="revelar-ao-rolar"><div className={`${classeCartao} border-l-[3px] border-l-[#8b3dff]`}><strong className="font-mono text-[#d8b4fe]">paginas/lobby/componentes/</strong><p className="mt-2 mb-0 text-[#c4c4ce]">Gera a apresentação visual das seções, cards de lobby e linhas de ranking.</p></div></article>
            <article className="revelar-ao-rolar"><div className={`${classeCartao} border-l-[3px] border-l-[#8b3dff]`}><strong className="font-mono text-[#d8b4fe]">paginas/lobby/logica/</strong><p className="mt-2 mb-0 text-[#c4c4ce]">Agrupa funções de cálculo e ordenação do ranking e sua inicialização.</p></div></article>
          </div>
          <Aviso className="mt-4">No Lobby, dados, componentes visuais e lógica JavaScript ficam em pastas distintas, facilitando a manutenção e evitando misturar responsabilidades.</Aviso>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="recursos-titulo">
          <CabecalhoSecao rotulo="JAVASCRIPT NA PRÁTICA" titulo="Funcionalidades e recursos técnicos" id="recursos-titulo" />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <article className="revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">◈</span>Formulário de cadastro</h3><p className={classeDescricao}>O script verifica tamanho mínimo, maiúscula, minúscula, número e caractere especial; compara senha e confirmação; e permite exibir ou ocultar os campos.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">▦</span>Lobby montado dinamicamente</h3><p className={classeDescricao}>Dados de exemplo são transformados em seções e cards. Cada carrossel horizontal navega por sua própria trilha.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">♙</span>Jogadores online demonstrativos</h3><p className={classeDescricao}>Uma lista definida localmente é renderizada na interface; ela não representa usuários conectados a um serviço real.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">♜</span>Cálculo do ranking</h3><p className="mb-2 text-[#c4c4ce]">A função calcula pontos, ordena os jogadores e atribui posições:</p><code className="inline-block rounded-lg bg-[rgba(139,61,255,.15)] px-3 py-2 text-base text-[#e9d5ff]">P(x) = 100x + 50</code><p className="mt-2 mb-0 text-[#c4c4ce]">Cada vitória acrescenta 100 pontos; há uma pontuação inicial de 50. Dados e classificação são demonstrativos.</p></div></article>
            <article className="md:col-span-2 revelar-ao-rolar"><div className={classeCartao}><h3 className="mb-2 text-lg font-medium"><span className="mr-2 text-[#c66bff]" aria-hidden="true">ƒ</span>Funções com responsabilidades separadas</h3><p className={classeDescricao}>O código separa verificação de senha, criação de componentes, navegação das trilhas e cálculo/renderização do ranking para reaproveitar operações e reduzir repetição.</p></div></article>
          </div>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="limites-titulo">
          <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-8">
              <CabecalhoSecao rotulo="ESTADO ATUAL" titulo="Limitações técnicas" id="limites-titulo" />
              <p className="mb-0 text-[#c4c4ce]">A versão atual é um protótipo frontend. Não há autenticação real nem banco de dados conectado. Jogadores, lobbies e pontuações são demonstrativos; recursos que dependem de servidor ainda não estão conectados.</p>
            </div>
            <Aviso className="items-center lg:col-span-4">As interfaces de login e cadastro não criam nem salvam contas reais.</Aviso>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default InformacoesTecnicas
