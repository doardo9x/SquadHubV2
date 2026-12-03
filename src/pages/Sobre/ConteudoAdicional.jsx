import SideBarGeral from '../../components/SideBarGeral'
import Footer from '../../components/Footer'

const classeCartao = 'h-full rounded-[18px] border border-white/[.08] bg-[#17171e] p-6 text-white'
const classeDescricao = 'mb-0 leading-[1.7] text-[#c4c4ce]'
const classeIconeRoadmap = 'mr-2 inline-block h-5 w-5 align-[-3px] text-[#a020f0]'

const ConteudoAdicional = () => {
  return (
    <div className="min-h-screen bg-[#0b0b0f] font-sans leading-[1.6] text-white">
      <SideBarGeral />

      <main className="mx-auto w-full max-w-[1140px] animate-lobby-entrada px-4 motion-reduce:animate-none">
        <section className="py-12 revelar-ao-rolar" aria-labelledby="titulo-conteudo-adicional">
          <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">POR TRÁS DO SQUADHUB</span>
          <h1 id="titulo-conteudo-adicional" className="mt-2 mb-3 text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1]">
            Mais sobre o <span className="text-[#c66bff]">projeto</span>
          </h1>
          <p className="mb-0 max-w-[850px] text-lg leading-[1.6] text-[#c4c4ce]">
            Veja o que o protótipo já apresenta e os próximos objetivos para a evolução da plataforma.
          </p>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="implementadas-titulo">
          <div className="mb-4">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">NO PROTÓTIPO</span>
            <h2 id="implementadas-titulo" className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Funcionalidades implementadas</h2>
            <p className="mb-0 text-[#c4c4ce]">Recursos presentes na interface atual, com dados e interações demonstrativos.</p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">01</span><h3 className="mt-3 mb-2 text-lg font-medium">Página inicial e navegação</h3><p className={classeDescricao}>Página inicial e links para navegar entre as páginas existentes.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">02</span><h3 className="mt-3 mb-2 text-lg font-medium">Interface de Login</h3><p className={classeDescricao}>Tela de acesso demonstrativa; não autentica contas reais.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">03</span><h3 className="mt-3 mb-2 text-lg font-medium">Interface de Cadastro</h3><p className={classeDescricao}>Formulário visual para apresentar o fluxo de criação de conta; não salva usuários.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">04</span><h3 className="mt-3 mb-2 text-lg font-medium">Requisitos de senha</h3><p className={classeDescricao}>Validação visual de tamanho, letras maiúsculas e minúsculas, número e caractere especial.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">05</span><h3 className="mt-3 mb-2 text-lg font-medium">Confirmação de senha</h3><p className={classeDescricao}>Compara os campos e informa se as senhas coincidem.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">06</span><h3 className="mt-3 mb-2 text-lg font-medium">Exibir ou ocultar senha</h3><p className={classeDescricao}>Controles alternam a visibilidade dos campos de senha.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">07</span><h3 className="mt-3 mb-2 text-lg font-medium">Salas por jogo</h3><p className={classeDescricao}>Lobby monta cards demonstrativos organizados por jogos.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">08</span><h3 className="mt-3 mb-2 text-lg font-medium">Carrosséis horizontais</h3><p className={classeDescricao}>Setas permitem percorrer as salas em trilhas independentes por jogo.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">09</span><h3 className="mt-3 mb-2 text-lg font-medium">Jogadores online demonstrativos</h3><p className={classeDescricao}>Lista gerada a partir de dados locais de exemplo, sem usuários conectados.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">10</span><h3 className="mt-3 mb-2 text-lg font-medium">Ranking da comunidade</h3><p className={classeDescricao}>Cálculo e ordenação automática a partir de vitórias fictícias, apenas para demonstrar a interface.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">11</span><h3 className="mt-3 mb-2 text-lg font-medium">Menu lateral compartilhado</h3><p className={classeDescricao}>Navegação consistente entre as páginas, com comportamento adaptado a telas menores.</p></div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}><span className="text-[.82rem] font-bold tracking-[.08em] text-[#c66bff]">12</span><h3 className="mt-3 mb-2 text-lg font-medium">Layout responsivo</h3><p className={classeDescricao}>Grid e componentes se ajustam a diferentes larguras de tela.</p></div></article>
          </div>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="futuras-titulo">
          <div className="mb-4">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">ROADMAP</span>
            <h2 id="futuras-titulo" className="mt-2 mb-2 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Funcionalidades futuras</h2>
            <p className="mb-0 text-[#c4c4ce]">Objetivos planejados para versões futuras; ainda não estão implementados ou conectados.</p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            <article className="revelar-ao-rolar"><div className={classeCartao}>
              <h3 className="mb-4 text-2xl font-medium"><svg className={classeIconeRoadmap} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1m1-14a3 3 0 0 1 0 6m1 2a5 5 0 0 1 4 5" /></svg>Comunidade</h3>
              <ul className="mb-0 list-disc pl-5 text-[#c4c4ce] marker:text-[#c66bff]"><li>Perfis personalizados</li><li className="mt-1">Sistema de amizade</li><li className="mt-1">Busca por jogo, nível e plataforma</li><li className="mt-1">Chat entre jogadores</li></ul>
            </div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}>
              <h3 className="mb-4 text-2xl font-medium"><svg className={classeIconeRoadmap} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8h12a3 3 0 0 1 2.9 3.8l-1.1 4a2.5 2.5 0 0 1-4.2 1.1L14 15h-4l-1.6 1.9a2.5 2.5 0 0 1-4.2-1.1l-1.1-4A3 3 0 0 1 6 8Z" /><path d="M7 10v4m-2-2h4m7-1h.01M18 13h.01" /></svg>Lobbies</h3>
              <ul className="mb-0 list-disc pl-5 text-[#c4c4ce] marker:text-[#c66bff]"><li>Criação e edição de salas</li><li className="mt-1">Entrada por código</li><li className="mt-1">Convites para jogadores</li><li className="mt-1">Gerenciamento de participantes</li><li className="mt-1">Filtros de busca</li></ul>
            </div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}>
              <h3 className="mb-4 text-2xl font-medium"><svg className={classeIconeRoadmap} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19V5m0 14h17M8 15l4-4 3 2 5-6" /></svg>Estatísticas</h3>
              <ul className="mb-0 list-disc pl-5 text-[#c4c4ce] marker:text-[#c66bff]"><li>Tracker de estatísticas reais</li><li className="mt-1">Histórico de partidas</li><li className="mt-1">Ranking baseado em dados reais</li><li className="mt-1">Integração com APIs de jogos</li></ul>
            </div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}>
              <h3 className="mb-4 text-2xl font-medium"><svg className={classeIconeRoadmap} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></svg>Inteligência artificial</h3>
              <ul className="mb-0 list-disc pl-5 text-[#c4c4ce] marker:text-[#c66bff]"><li>Recomendação de jogadores compatíveis</li><li className="mt-1">Sugestões de equipes</li><li className="mt-1">Análise de desempenho</li><li className="mt-1">Recursos de moderação</li></ul>
            </div></article>
            <article className="revelar-ao-rolar"><div className={classeCartao}>
              <h3 className="mb-4 text-2xl font-medium"><svg className={classeIconeRoadmap} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M7 7V4h10v3M7 13h.01M12 13h.01M17 13h.01M8 17h8" /></svg>Infraestrutura</h3>
              <ul className="mb-0 list-disc pl-5 text-[#c4c4ce] marker:text-[#c66bff]"><li>Autenticação real</li><li className="mt-1">Banco de dados</li><li className="mt-1">Atualização em tempo real</li><li className="mt-1">Segurança e privacidade dos usuários</li></ul>
            </div></article>
          </div>

          <p className="mt-3 mb-0 flex items-start gap-2 text-sm text-[#d8b4fe]">
            <svg className="mt-0.5 h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></svg>
            Todos os itens desta seção são planejados e dependem de desenvolvimento futuro.
          </p>
        </section>

        <section className="border-t border-white/[.12] py-12 revelar-ao-rolar" aria-labelledby="evolucao-titulo">
          <div className="rounded-[18px] border border-white/[.08] bg-[radial-gradient(circle_at_100%_0,rgba(160,32,240,0.2),transparent_55%),#17171e] p-6 lg:p-12">
            <span className="text-[.76rem] font-bold tracking-[.12em] text-[#c66bff]">PRÓXIMOS PASSOS</span>
            <h2 id="evolucao-titulo" className="mt-2 mb-3 text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-tight">Evolução do projeto</h2>
            <p className={classeDescricao}>O SquadHub está sendo desenvolvido gradualmente, começando pela estrutura visual e pelas funcionalidades frontend. No futuro, poderá evoluir para uma plataforma conectada a serviços reais.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default ConteudoAdicional
