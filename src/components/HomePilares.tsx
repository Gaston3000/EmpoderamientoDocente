import type { ReactNode } from 'react';
import { Compass, OpenBook, CoordinateAxes, PuzzlePair } from './HomeDecor';

type Pilar = {
  num: string;
  title: string;
  text: ReactNode;
  tag: string;
  icon: ReactNode;
};

const PILARES: Pilar[] = [
  {
    num: '01',
    title: 'Formación docente',
    text: (
      <>
        <strong className="font-medium text-ink">Procesos de desarrollo profesional situados</strong>, sostenidos en el tiempo y anclados en las{' '}
        <strong className="font-medium text-ink">prácticas reales del aula</strong>.
      </>
    ),
    tag: 'Aula · Territorio',
    icon: <Compass className="w-full h-auto" />,
  },
  {
    num: '02',
    title: 'Acompañamiento institucional',
    text: (
      <>
        <strong className="font-medium text-ink">Diagnóstico, diseño curricular y seguimiento</strong> de proyectos con foco en la matemática educativa.
      </>
    ),
    tag: 'Instituciones · Currículum',
    icon: <OpenBook className="w-full h-auto" />,
  },
  {
    num: '03',
    title: 'Investigación aplicada',
    text: (
      <>
        Producción y difusión de conocimiento sobre <strong className="font-medium text-ink">cómo se aprende y se enseña matemática</strong> en contextos reales.
      </>
    ),
    tag: 'Investigación · Publicaciones',
    icon: <CoordinateAxes className="w-full h-auto" />,
  },
];

export function HomePilares() {
  return (
    <section
      id="pilares"
      className="relative py-20 md:py-32 px-5 md:px-10 lg:px-14 max-w-[1400px] mx-auto overflow-hidden"
    >
      {/* Ambient glyph */}
      <span
        className="math-glyph math-glyph--drift"
        style={{ left: '-2vw', top: '10%', fontSize: 'clamp(180px, 22vw, 340px)', opacity: 0.03 }}
        aria-hidden="true"
      >
        π
      </span>

      {/* Puzzle backdrop — right side, muy sutil */}
      <div
        aria-hidden="true"
        className="absolute hidden lg:block text-ink pointer-events-none"
        style={{
          right: '-5vw',
          top: '3vh',
          width: 'clamp(240px, 22vw, 360px)',
          opacity: 0.04,
          transform: 'rotate(-4deg)',
        }}
      >
        <PuzzlePair className="w-full h-auto" />
      </div>

      {/* Header — 2-column editorial composition */}
      <div className="relative z-10 mb-12 md:mb-20 grid grid-cols-12 gap-10 md:gap-12 items-end">
        {/* Left: eyebrow + heading */}
        <div className="col-span-12 md:col-span-7">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-8 bg-amber" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber">
              Nuestro enfoque
            </span>
          </div>
          <h2
            className="font-display font-light text-ink leading-[1.08]"
            style={{ fontSize: 'clamp(28px, 4vw, 52px)', letterSpacing: '-0.012em' }}
          >
            Tres pilares que sostienen
            <br />
            <em>nuestro trabajo.</em>
          </h2>
          <p className="font-body text-[14.5px] md:text-[15px] leading-[1.7] text-ink-muted mt-6 max-w-[46ch]">
            <strong className="font-medium text-ink">Más de una década</strong> construyendo metodologías que{' '}
            conectan la <strong className="font-medium text-ink">investigación matemática</strong> con la{' '}
            <strong className="font-medium text-ink">práctica docente real</strong>.
          </p>
        </div>

        {/* Right: manifiesto — editorial pull quote */}
        <aside className="col-span-12 md:col-span-5 md:col-start-8 relative pt-8 md:pt-0 border-t md:border-t-0 md:pl-8 md:border-l border-hairline">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-muted">
              Manifiesto · 01
            </span>
            <div className="flex-1 h-px bg-hairline" aria-hidden="true" />
          </div>
          <blockquote
            className="font-display italic font-light text-ink leading-[1.18]"
            style={{ fontSize: 'clamp(20px, 2vw, 28px)', letterSpacing: '-0.005em' }}
          >
            <span className="text-amber not-italic font-display text-[1.1em] leading-none align-[-0.08em] mr-1">"</span>
            Investigamos <strong className="font-medium not-italic text-ink">con</strong> los docentes,<br />
            no <strong className="font-medium not-italic text-ink">sobre</strong> ellos.
          </blockquote>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.24em] text-ink-muted">
            Principio fundacional · Desde 2010
          </p>
        </aside>
      </div>

      {/* Pilares */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-hairline">
        {PILARES.map((p, i) => {
          const isLast = i === PILARES.length - 1;
          return (
            <div
              key={p.num}
              className={`group py-9 md:py-10 md:pr-10 relative ${!isLast ? 'border-b md:border-b-0 md:border-r border-hairline' : ''} ${i > 0 ? 'md:pl-10' : ''}`}
            >
              {/* Faint illustration backdrop for each pillar */}
              <div
                aria-hidden="true"
                className="absolute right-0 md:right-10 top-8 text-ink pointer-events-none transition-opacity duration-500 group-hover:opacity-[0.08]"
                style={{ width: 'clamp(60px, 6vw, 92px)', opacity: 0.04 }}
              >
                {p.icon}
              </div>

              <div className="relative z-10 max-w-[34ch] pr-20 md:pr-0">
                <div className="flex items-baseline gap-4 mb-5 md:mb-6">
                  <span
                    className="font-display font-light italic text-ink/12 leading-none"
                    style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
                    aria-hidden="true"
                  >
                    {p.num}
                  </span>
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-ink-muted">
                    {p.tag}
                  </span>
                </div>
                <h3
                  className="font-display font-light text-ink mb-3 md:mb-4 leading-[1.2]"
                  style={{ fontSize: 'clamp(18px, 1.8vw, 24px)' }}
                >
                  {p.title}
                </h3>
                <p className="font-body text-[13.5px] md:text-[14px] leading-[1.75] text-ink-muted">
                  {p.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
