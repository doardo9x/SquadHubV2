import Sidebar from '../../components/Lobby/Sidebar'
import Footer from '../../components/Footer'
import './InformacoesTecnicas.css'

const tecnologias = [
  ['⚛', 'React', 'Organiza as páginas em componentes reutilizáveis e atualiza a interface conforme o estado muda.'],
  ['JSX', 'JSX', 'Permite descrever a estrutura semântica das páginas dentro dos componentes React.'],
  ['{}', 'JavaScript', 'Implementa validação de formulários, filtros do Lobby, navegação e outras interações do protótipo.'],
  ['▦', 'Tailwind CSS', 'Define o layout responsivo e os estilos utilitários usados pelos componentes.'],
  ['◈', 'CSS', 'Complementa o Tailwind com estilos locais, animações e ajustes específicos de cada página.'],
  ['↗', 'React Router', 'Controla as rotas do aplicativo e mantém a navegação entre páginas sem recarregar o documento.'],
  ['⚡', 'Vite', 'Executa o servidor de desenvolvimento e gera a versão de produção do aplicativo.'],
  ['Aa', 'Google Fonts — Fredoka', 'Carrega a família Fredoka, adotada como tipografia da identidade visual do SquadHub.'],
  ['⑂', 'Git e GitHub', 'Apoiam o versionamento do código, a organização de branches e a colaboração entre integrantes.'],
]

const estrutura = [
  ['src/pages/', 'Contém as páginas React associadas às rotas do aplicativo.'],
  ['src/components/', 'Agrupa componentes compartilhados e componentes específicos do Lobby.'],
  ['src/assets/', 'Armazena imagens e outros recursos importados pelos componentes.'],
  ['src/data/', 'Mantém dados locais usados pelas telas demonstrativas.'],
  ['src/App.jsx e src/main.jsx', 'Definem as rotas e inicializam a aplicação React.'],
  ['public/', 'Guarda arquivos estáticos servidos diretamente, como o favicon e o logo da navegação.'],
  ['zProjetoInicial/SquadHub/', 'Preserva os arquivos HTML/CSS originais como referência; o aplicativo ativo usa as páginas React de src/.'],
]

const recursos = [
  ['♢', 'Formulário de cadastro', 'A validação em React verifica os campos, os requisitos de senha, a confirmação e o aceite dos termos; também permite exibir ou ocultar a senha.'],
  ['▤', 'Navegação entre páginas', 'React Router conecta as páginas e redireciona os endereços HTML antigos para as rotas React correspondentes.'],
  ['♟', 'Lobby interativo demonstrativo', 'Filtros, busca, ordenação e entrada ou saída de salas funcionam localmente com dados de exemplo, sem conexão a um servidor.'],
  ['✦', 'Preferências de movimento', 'Animações decorativas respeitam a preferência do navegador por movimento reduzido.'],
]

const InformacoesTecnicas = () => {
  return (
    <div className="informational-page min-h-screen text-white">
      <Sidebar />
      <div className="flex min-h-screen flex-col">
        <main className="informational-content mx-auto w-full max-w-[1200px] flex-1 px-4 sm:px-6">
          <section className="py-12 sm:py-16">
            <div className="max-w-4xl py-4 sm:py-8">
              <span className="sobretitulo">DESENVOLVIMENTO</span>
              <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
                INFORMAÇÕES <span className="text-[#c66bff]">TÉCNICAS</span>
              </h1>
              <p className="mb-0 max-w-3xl text-lg leading-relaxed text-[#c4c4ce]">
                Conheça como o SquadHub foi estruturado, quais tecnologias utiliza e o que o protótipo já demonstra.
              </p>
            </div>
          </section>

          <section className="informational-section py-12" aria-labelledby="sobre-titulo">
            <div className="mb-4 border-b border-white/10 pb-4">
              <span className="sobretitulo">VISÃO GERAL</span>
              <h2 id="sobre-titulo" className="text-3xl font-semibold sm:text-4xl">Sobre o projeto</h2>
            </div>
            <div className="max-w-4xl text-[#f7f4ff]">
              <p>O SquadHub é uma plataforma que busca aproximar jogadores, facilitar a formação de equipes e organizar lobbies para partidas online.</p>
              <p className="mb-0">A proposta é reunir em uma interface os espaços para explorar salas e conhecer a ideia de uma comunidade gamer. Esta versão apresenta a estrutura visual e interações frontend demonstrativas.</p>
            </div>
          </section>

          <section className="informational-section py-12" aria-labelledby="tecnologias-titulo">
            <div className="mb-6 border-b border-white/10 pb-4">
              <span className="sobretitulo">FERRAMENTAS</span>
              <h2 id="tecnologias-titulo" className="text-3xl font-semibold sm:text-4xl">Tecnologias utilizadas</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {tecnologias.map(([icon, title, description]) => (
                <article className="cartao-informacoes flex h-full gap-3 p-5" key={title}>
                  <span className="icone-informacoes shrink-0" aria-hidden="true">{icon}</span>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                    <p className="mb-0 text-[#c4c4ce]">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="informational-section py-12" aria-labelledby="estrutura-titulo">
            <div className="mb-6 border-b border-white/10 pb-4">
              <span className="sobretitulo">ARQUITETURA</span>
              <h2 id="estrutura-titulo" className="text-3xl font-semibold sm:text-4xl">Organização dos arquivos</h2>
              <p className="mb-0 text-[#c4c4ce]">As pastas separam páginas, recursos compartilhados e partes específicas da experiência.</p>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {estrutura.map(([name, description]) => (
                <article className="cartao-informacoes arquivo-informacoes h-full p-5" key={name}>
                  <strong>{name}</strong>
                  <p className="mt-2 mb-0 text-[#c4c4ce]">{description}</p>
                </article>
              ))}
            </div>
            <div className="alerta-prototipo mt-4 flex items-start gap-2 rounded-md p-4" role="note">
              <span aria-hidden="true">⌘</span>
              <span>Filtros e ações demonstrativas do Lobby são controlados pelo estado React; os cartões, seções e painéis são componentes separados para facilitar a manutenção.</span>
            </div>
          </section>

          <section className="informational-section py-12" aria-labelledby="recursos-titulo">
            <div className="mb-6 border-b border-white/10 pb-4">
              <span className="sobretitulo">JAVASCRIPT NA PRÁTICA</span>
              <h2 id="recursos-titulo" className="text-3xl font-semibold sm:text-4xl">Funcionalidades e recursos técnicos</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {recursos.map(([icon, title, description]) => (
                <article className="cartao-informacoes h-full p-5" key={title}>
                  <h3 className="mb-2 text-lg font-semibold"><span className="mr-2 text-[#c66bff]" aria-hidden="true">{icon}</span>{title}</h3>
                  <p className="mb-0 text-[#c4c4ce]">{description}</p>
                </article>
              ))}
              <article className="cartao-informacoes h-full p-5">
                <h3 className="mb-2 text-lg font-semibold"><span className="mr-2 text-[#c66bff]" aria-hidden="true">♜</span>Cálculo do ranking</h3>
                <p className="mb-2 text-[#c4c4ce]">A função calcula pontos, ordena os jogadores e atribui posições:</p>
                <code className="formula-pontos">P(x) = 100x + 50</code>
                <p className="mt-2 mb-0 text-[#c4c4ce]">Cada vitória acrescenta 100 pontos; há uma pontuação inicial de 50. Dados e classificação são demonstrativos.</p>
              </article>
              <article className="cartao-informacoes p-5 md:col-span-2">
                <h3 className="mb-2 text-lg font-semibold"><span className="mr-2 text-[#c66bff]" aria-hidden="true">{'{}'}</span>Funções com responsabilidades separadas</h3>
                <p className="mb-0 text-[#c4c4ce]">Os formulários validam os dados no próprio componente, enquanto elementos como menu, rodapé, cartões e seções do Lobby são separados para reutilização.</p>
              </article>
            </div>
          </section>

          <section className="informational-section py-12" aria-labelledby="limites-titulo">
            <div className="grid items-stretch gap-3 lg:grid-cols-[2fr_1fr]">
              <div>
                <span className="sobretitulo">ESTADO ATUAL</span>
                <h2 id="limites-titulo" className="text-3xl font-semibold sm:text-4xl">Limitações técnicas</h2>
                <p className="mb-0 text-[#c4c4ce]">A versão atual é um protótipo frontend. Não há autenticação real nem banco de dados conectado. Jogadores, lobbies e pontuações são demonstrativos; recursos que dependem de servidor ainda não estão conectados.</p>
              </div>
              <div className="alerta-prototipo flex items-center gap-2 rounded-md p-4">
                <span aria-hidden="true">ⓘ</span>
                <span>As interfaces de login e cadastro não criam nem salvam contas reais.</span>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default InformacoesTecnicas
