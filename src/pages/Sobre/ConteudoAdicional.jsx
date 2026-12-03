import Sidebar from '../../components/Lobby/Sidebar'
import Footer from '../../components/Footer'
import './ConteudoAdicional.css'

const funcionalidades = [
  ['Página inicial e navegação', 'Página inicial e links para navegar entre as páginas existentes.'],
  ['Interface de Login', 'Tela de acesso demonstrativa; não autentica contas reais.'],
  ['Interface de Cadastro', 'Formulário visual para apresentar o fluxo de criação de conta; não salva usuários.'],
  ['Requisitos de senha', 'Validação visual de tamanho, letras maiúsculas e minúsculas, número e caractere especial.'],
  ['Confirmação de senha', 'Compara os campos e informa se as senhas coincidem.'],
  ['Exibir ou ocultar senha', 'Controles alternam a visibilidade dos campos de senha.'],
  ['Salas por jogo', 'Lobby monta cards demonstrativos organizados por jogos.'],
  ['Carrosséis horizontais', 'Setas permitem percorrer as salas em trilhas independentes por jogo.'],
  ['Jogadores online demonstrativos', 'Lista gerada a partir de dados locais de exemplo, sem usuários conectados.'],
  ['Ranking da comunidade', 'Cálculo e ordenação automática a partir de vitórias fictícias, apenas para demonstrar a interface.'],
  ['Menu lateral compartilhado', 'Navegação consistente entre as páginas, com comportamento adaptado a telas menores.'],
  ['Layout responsivo', 'Grid e componentes se ajustam a diferentes larguras de tela.'],
]

const futuras = [
  {
    icon: '♟',
    title: 'Comunidade',
    items: ['Perfis personalizados', 'Sistema de amizade', 'Busca por jogo, nível e plataforma', 'Chat entre jogadores'],
  },
  {
    icon: '◉',
    title: 'Lobbies',
    items: ['Criação e edição de salas', 'Entrada por código', 'Convites para jogadores', 'Gerenciamento de participantes', 'Filtros de busca'],
  },
  {
    icon: '▥',
    title: 'Estatísticas',
    items: ['Tracker de estatísticas reais', 'Histórico de partidas', 'Ranking baseado em dados reais', 'Integração com APIs de jogos'],
  },
  {
    icon: '✦',
    title: 'Inteligência artificial',
    items: ['Recomendação de jogadores compatíveis', 'Sugestões de equipes', 'Análise de desempenho', 'Recursos de moderação'],
  },
  {
    icon: '▣',
    title: 'Infraestrutura',
    items: ['Autenticação real', 'Banco de dados', 'Atualização em tempo real', 'Segurança e privacidade dos usuários'],
  },
]

const ConteudoAdicional = () => {
  return (
    <div className="informational-page min-h-screen text-white">
      <Sidebar />
      <div className="flex min-h-screen flex-col">
        <main className="informational-content mx-auto w-full max-w-[1200px] flex-1 px-4 sm:px-6">
          <section className="py-12 sm:py-16">
            <span className="sobretitulo">POR TRÁS DO SQUADHUB</span>
            <h1 className="mt-2 mb-3 text-4xl font-bold leading-tight sm:text-6xl">
              Mais sobre o <span className="text-[#c66bff]">projeto</span>
            </h1>
            <p className="mb-0 max-w-3xl text-lg leading-relaxed text-[#c4c4ce]">
              Veja o que o protótipo já apresenta e os próximos objetivos para a evolução da plataforma.
            </p>
          </section>

          <section className="informational-section py-12" aria-labelledby="implementadas-titulo">
            <div className="mb-6">
              <span className="sobretitulo">NO PROTÓTIPO</span>
              <h2 id="implementadas-titulo" className="mt-2 mb-2 text-3xl font-semibold sm:text-4xl">Funcionalidades implementadas</h2>
              <p className="mb-0 text-[#c4c4ce]">Recursos presentes na interface atual, com dados e interações demonstrativos.</p>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {funcionalidades.map(([title, description], index) => (
                <article className="cartao-valor h-full p-5" key={title}>
                  <span className="numero-roteiro">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                  <p className="mb-0 leading-relaxed text-[#c4c4ce]">{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="informational-section py-12" aria-labelledby="futuras-titulo">
            <div className="mb-6">
              <span className="sobretitulo">ROADMAP</span>
              <h2 id="futuras-titulo" className="mt-2 mb-2 text-3xl font-semibold sm:text-4xl">Funcionalidades futuras</h2>
              <p className="mb-0 text-[#c4c4ce]">Objetivos planejados para versões futuras; ainda não estão implementados ou conectados.</p>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {futuras.map(({ icon, title, items }) => (
                <article className="cartao-historia h-full p-5" key={title}>
                  <h3 className="mb-4 text-xl font-semibold">
                    <span className="mr-2 text-[#c66bff]" aria-hidden="true">{icon}</span>{title}
                  </h3>
                  <ul className="lista-futuras mb-0">
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
            <p className="nota-planejamento mt-4 mb-0">
              <span className="mr-2" aria-hidden="true">ⓘ</span>
              Todos os itens desta seção são planejados e dependem de desenvolvimento futuro.
            </p>
          </section>

          <section className="informational-section py-12" aria-labelledby="evolucao-titulo">
            <div className="cartao-evolucao p-6 sm:p-10">
              <span className="sobretitulo">PRÓXIMOS PASSOS</span>
              <h2 id="evolucao-titulo" className="mt-2 text-3xl font-semibold sm:text-4xl">Evolução do projeto</h2>
              <p className="mb-0 leading-relaxed text-[#c4c4ce]">
                O SquadHub está sendo desenvolvido gradualmente, começando pela estrutura visual e pelas funcionalidades frontend. No futuro, poderá evoluir para uma plataforma conectada a serviços reais.
              </p>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default ConteudoAdicional
