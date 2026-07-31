export function NextMeeting() {
  return (
    <section className="rounded-[4px] border border-border bg-surface p-5 sm:p-7" aria-labelledby="proxima-reunion">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Próximo encuentro</p>
      <h2 id="proxima-reunion" className="mt-3 font-sans text-4xl font-semibold leading-tight">
        31 de enero
      </h2>
      <div className="mt-5 grid gap-3 text-base text-muted sm:grid-cols-3">
        <p><span aria-hidden="true" className="mr-1 opacity-70">🕓</span>4:00 p. m.</p>
        <p><span aria-hidden="true" className="mr-1 opacity-70">📍</span>Casa del Árbol, Tlaxcala</p>
        <p><span aria-hidden="true" className="mr-1 opacity-70">☕</span>Habrá café y tiempo para conversar.</p>
      </div>
    </section>
  );
}
