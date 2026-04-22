export function HomeCTA() {
  return (
    <section
      id="contacto"
      className="relative border-t border-hairline py-20 md:py-32 px-5 md:px-10 lg:px-14 max-w-[1400px] mx-auto overflow-hidden"
    >
      {/* Ambient ∴ glyph — editorial conclusion */}
      <span
        className="math-glyph math-glyph--drift-slow"
        style={{
          left: '-2vw',
          bottom: '-4vh',
          fontSize: 'clamp(200px, 24vw, 380px)',
          opacity: 0.035,
        }}
        aria-hidden="true"
      >
        ∴
      </span>

      {/* Subtle graph paper, anchored top-right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.018]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--color-ink) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 60% 80% at 85% 15%, black 10%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 60% 80% at 85% 15%, black 10%, transparent 80%)',
        }}
      />

      <div className="relative z-10 grid grid-cols-12 gap-10 md:gap-16 items-start">
        {/* Left: heading + copy + CTA */}
        <div className="col-span-12 md:col-span-7">
          <div className="flex items-center gap-4 mb-6 md:mb-7">
            <div className="h-px w-8 bg-amber" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber">
              Trabajemos juntos
            </span>
          </div>

          <h2
            className="font-display font-light text-ink leading-[1.06] mb-6 md:mb-7"
            style={{ fontSize: 'clamp(30px, 4.5vw, 58px)', letterSpacing: '-0.014em' }}
          >
            Llevá la matemática educativa
            <br />
            <em>a tu institución.</em>
          </h2>

          <p className="font-body text-[14.5px] md:text-[15px] leading-[1.7] md:leading-[1.75] text-ink-muted mb-8 md:mb-10 max-w-[46ch]">
            <strong className="font-medium text-ink">Contanos qué necesitás</strong> y te
            proponemos un camino a medida. Procesos serios,{' '}
            <strong className="font-medium text-ink">decisiones lentas</strong>, resultados reales.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center sm:justify-start gap-2 font-mono text-[11px] uppercase tracking-[0.22em] bg-ink text-paper px-7 sm:px-8 py-4 hover:bg-amber transition-colors duration-300"
            >
              Escribinos hoy
              <svg
                viewBox="0 0 12 12"
                className="w-2.5 h-2.5 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1 11L11 1M11 1H4M11 1V8"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink-muted flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
              Respuesta en 48 h hábiles
            </span>
          </div>
        </div>

        {/* Right: editorial process card — "Cómo empezamos" */}
        <aside className="col-span-12 md:col-span-5 md:col-start-8 relative pt-10 md:pt-0 border-t md:border-t-0 md:pl-10 md:border-l border-hairline">
          <div className="flex items-center gap-3 mb-7 md:mb-8">
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-muted">
              Cómo empezamos · 03 pasos
            </span>
            <div className="flex-1 h-px bg-hairline" aria-hidden="true" />
          </div>

          <ol className="space-y-7 md:space-y-8">
            {[
              {
                num: '01',
                title: 'Conversamos',
                desc: 'Una llamada de 30 min para entender tu contexto institucional y tus docentes.',
              },
              {
                num: '02',
                title: 'Diagnosticamos',
                desc: 'Revisamos currículum, prácticas áulicas y restricciones reales. Sin asumir nada.',
              },
              {
                num: '03',
                title: 'Diseñamos',
                desc: 'Armamos una propuesta a medida. Si no encaja, lo decimos. No vendemos genéricos.',
              },
            ].map((step) => (
              <li key={step.num} className="flex gap-4 md:gap-5 group">
                <span
                  className="font-display font-light italic text-ink/15 leading-none shrink-0 transition-colors duration-300 group-hover:text-amber/60"
                  style={{ fontSize: '28px' }}
                  aria-hidden="true"
                >
                  {step.num}
                </span>
                <div>
                  <h3 className="font-display font-light text-ink text-[16.5px] md:text-[17px] leading-tight mb-1.5">
                    {step.title}
                  </h3>
                  <p className="font-body text-[13px] md:text-[13.5px] leading-[1.6] text-ink-muted">
                    {step.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Closing signature line */}
          <p className="mt-8 md:mt-10 pt-6 border-t border-hairline font-mono text-[9px] uppercase tracking-[0.24em] text-ink-muted">
            Sin apuros · Sin recetas · Desde 2010
          </p>
        </aside>
      </div>
    </section>
  );
}
