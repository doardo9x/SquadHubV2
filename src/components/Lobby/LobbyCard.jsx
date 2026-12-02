const LobbyCard = () => {
  return (
    <article className="relative isolate flex min-h-[172px] w-full min-w-0 overflow-hidden rounded-2xl bg-[#17171e] bg-[radial-gradient(ellipse_at_18%_20%,rgba(39,148,83,.16),transparent_50%)]">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,#0b0d1626,#06060d80)] opacity-50" />
      <div className="flex min-h-[172px] w-full flex-col p-4 max-sm:p-[.65rem]">
        <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-[.7rem] bg-[#06060c9e] text-sm font-bold max-sm:left-[.65rem] max-sm:top-[.65rem]">FC</span>
        <div className="min-h-[5.3rem] pl-[3.4rem] max-sm:pt-[3.1rem] max-sm:pl-0">
          <h3 className="mb-1 text-[.95rem] font-medium">Rumo ao Elite</h3>
          <p className="mb-2 text-[.78rem] text-[#d1cce3]">4/10 jogadores</p>
          <div className="flex flex-wrap gap-[.3rem]"><span className="rounded-full bg-[#292929] px-[.55rem] py-[.18rem] text-[.66rem] text-[#d2b3ff]">Ranqueado</span><span className="rounded-full bg-[#292929] px-[.55rem] py-[.18rem] text-[.66rem] text-[#d2b3ff]">PC / Console</span></div>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div className="flex pl-[.2rem]" aria-label="Participantes do lobby"><span className="grid h-6 w-6 place-items-center rounded-full bg-[linear-gradient(135deg,#b6a4d5,#474166)] text-[.6rem]">J</span><span className="-ml-[.2rem] grid h-6 w-6 place-items-center rounded-full bg-[linear-gradient(135deg,#b6a4d5,#474166)] text-[.6rem]">M</span><span className="-ml-[.2rem] grid h-6 w-6 place-items-center rounded-full bg-[linear-gradient(135deg,#b6a4d5,#474166)] text-[.6rem]">R</span></div>
          <button type="button" disabled className="rounded-md bg-[#a020f0] px-[.6rem] py-[.3rem] text-[.72rem] text-white disabled:cursor-not-allowed disabled:opacity-70">Em breve <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </article>
  )
}

export default LobbyCard
