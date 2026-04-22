import { ChalkboardTeacher, CircleDiagram } from './HomeDecor';

export function HomeBrief() {
  return (
    <section className="relative border-t border-hairline py-20 md:py-32 px-5 md:px-10 lg:px-14 max-w-[1400px] mx-auto overflow-hidden">
      {/* Ambient ∫ glyph */}
      <span
        className="math-glyph math-glyph--drift-slow"
        style={{ right: '-1vw', top: '-4vh', fontSize: 'clamp(220px, 26vw, 420px)', opacity: 0.035 }}
        aria-hidden="true"
      >
        ∫
      </span>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        {/* Text column */}
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-amber" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber">
              Quiénes somos
            </span>
          </div>
          <h2
            className="font-display font-light text-ink leading-[1.08] mb-6 md:mb-7"
            style={{ fontSize: 'clamp(26px, 3.5vw, 46px)', letterSpacing: '-0.012em' }}
          >
            Un equipo que nació<br />
            de una <em>pregunta incómoda.</em>
          </h2>
          <div className="space-y-4 mb-8">
            <p className="font-body text-[14.5px] md:text-[15px] leading-[1.7] md:leading-[1.75] text-ink-muted">
              Nacemos del PIDPDM — Programa Interdisciplinario para el Desarrollo Profesional
              Docente en Matemáticas del Cinvestav-IPN. Desde 2010, trabajamos en la
              intersección entre la investigación y el aula.
            </p>
            <p className="font-body text-[14.5px] md:text-[15px] leading-[1.7] md:leading-[1.75] text-ink-muted">
              Investigamos con los docentes, no sobre ellos. El conocimiento que producimos
              regresa al aula donde fue generado.
            </p>
          </div>

          {/* Micro data strip */}
          <div className="flex flex-wrap items-center gap-x-7 md:gap-x-8 gap-y-3 mb-10 pt-5 border-t border-hairline">
            <div>
              <span className="font-display italic text-ink text-[22px] leading-none">2010</span>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-ink-muted mt-1">Origen · México</p>
            </div>
            <div>
              <span className="font-display italic text-ink text-[22px] leading-none">PIDPDM</span>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-ink-muted mt-1">Cinvestav-IPN</p>
            </div>
            <div>
              <span className="font-display italic text-ink text-[22px] leading-none">5 países</span>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-ink-muted mt-1">Latinoamérica</p>
            </div>
          </div>

          <button
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink border-b border-ink hover:border-amber hover:text-amber transition-colors duration-300 pb-0.5"
          >
            Conocé nuestra historia
            <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none" aria-hidden="true">
              <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Visual column — editorial plate */}
        <div className="relative">
          {/* Framed plate */}
          <figure className="relative aspect-[4/3.2] bg-paper-deep border border-hairline overflow-hidden">
            {/* Corner registration marks — printer's plate feel */}
            <CornerTicks />

            {/* Dot matrix texture */}
            <div
              className="absolute inset-0 opacity-[0.06] pointer-events-none"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
                backgroundSize: '14px 14px',
                color: 'var(--color-ink)',
              }}
              aria-hidden="true"
            />

            {/* Hairline cross */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-hairline" aria-hidden="true" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-hairline" aria-hidden="true" />

            {/* Main illustration: chalkboard + teacher */}
            <div
              className="absolute inset-0 flex items-center justify-center px-10 pt-4 pb-14 text-ink"
              style={{ opacity: 0.55 }}
            >
              <ChalkboardTeacher className="w-full h-auto max-h-full" />
            </div>

            {/* Small circle diagram — bottom-left, as a ladrillo de estudio */}
            <div
              className="absolute left-5 bottom-5 text-ink"
              style={{ width: 'clamp(46px, 7%, 70px)', opacity: 0.3 }}
              aria-hidden="true"
            >
              <CircleDiagram className="w-full h-auto" />
            </div>

            {/* Plate caption inside frame */}
            <figcaption className="absolute bottom-5 right-5 max-w-[58%] text-right">
              <p className="font-mono text-[8.5px] uppercase tracking-[0.24em] text-ink-muted">
                Fig. 01 · Taller de formación
              </p>
              <p className="font-display italic text-[14px] text-ink mt-1 leading-[1.3]">
                "El teorema nos reúne."
              </p>
            </figcaption>
          </figure>

          {/* Floating quote card — on desktop flota sobre la figura; en mobile queda alineado debajo a la derecha */}
          <div className="relative mt-6 ml-auto w-[min(88%,280px)] md:absolute md:mt-0 md:-bottom-8 md:-right-8 md:w-auto md:max-w-[260px] bg-ink text-paper p-5 md:p-6 shadow-[0_20px_60px_-18px_rgba(10,10,10,0.45)]">
            <span
              className="font-display italic text-amber text-[32px] md:text-[34px] leading-none block mb-2"
              aria-hidden="true"
            >
              "
            </span>
            <p className="font-body text-[12.5px] md:text-[13px] leading-[1.65] text-paper/80">
              Los docentes que entienden el por qué de la matemática enseñan de manera
              radicalmente distinta.
            </p>
            <div className="flex items-center gap-3 mt-4 pt-3 border-t border-paper/10">
              <span className="font-mono text-[8.5px] uppercase tracking-[0.24em] text-paper/60">
                Dra. R. Cantoral
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Corner registration marks — small hairline crosses at each plate corner. */
function CornerTicks() {
  const tick = (className: string) => (
    <span
      aria-hidden="true"
      className={`absolute ${className} w-4 h-4`}
      style={{
        backgroundImage:
          'linear-gradient(to right, var(--color-ink) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink) 1px, transparent 1px)',
        opacity: 0.35,
      }}
    />
  );
  return (
    <>
      {tick('top-3 left-3')}
      {tick('top-3 right-3 scale-x-[-1]')}
      {tick('bottom-3 left-3 scale-y-[-1]')}
      {tick('bottom-3 right-3 scale-x-[-1] scale-y-[-1]')}
    </>
  );
}
