import type { ReactNode } from 'react';
import { Compass, OpenBook, Protractor, Pencil } from './HomeDecor';

type Servicio = {
  num: string;
  title: string;
  desc: string;
  tags: string[];
  href: string;
  icon: ReactNode;
};

const SERVICIOS: Servicio[] = [
  {
    num: '01',
    title: 'Formación docente',
    desc: 'Programas presenciales e intensivos de desarrollo profesional para equipos docentes.',
    tags: ['Presencial', 'Online'],
    href: '#servicios',
    icon: <Compass className="w-full h-auto" />,
  },
  {
    num: '02',
    title: 'Acompañamiento institucional',
    desc: 'Diagnóstico, diseño y seguimiento de proyectos curriculares y pedagógicos.',
    tags: ['Diagnóstico', 'Curricular'],
    href: '#servicios',
    icon: <OpenBook className="w-full h-auto" />,
  },
  {
    num: '03',
    title: 'Talleres',
    desc: 'Jornadas temáticas, workshops y eventos de corta duración sobre matemática educativa.',
    tags: ['Presencial', 'Intensivo'],
    href: '#servicios',
    icon: <Protractor className="w-full h-auto" />,
  },
  {
    num: '04',
    title: 'Cursos',
    desc: 'Formación online y semipresencial a tu propio ritmo, con certificación.',
    tags: ['Online', 'Semipresencial'],
    href: '#servicios',
    icon: <Pencil className="w-full h-auto" />,
  },
];

export function HomeServicios() {
  return (
    <section
      id="servicios"
      className="relative border-t border-hairline py-20 md:py-32 px-5 md:px-10 lg:px-14 max-w-[1400px] mx-auto overflow-hidden"
    >
      {/* Graph paper backdrop — muy sutil */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--color-ink) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 70% 80% at 80% 20%, black 10%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 70% 80% at 80% 20%, black 10%, transparent 80%)',
        }}
      />

      {/* Header row */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
        <div>
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-8 bg-amber" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber">
              Lo que hacemos
            </span>
          </div>
          <h2
            className="font-display font-light text-ink leading-[1.08]"
            style={{ fontSize: 'clamp(28px, 4vw, 52px)', letterSpacing: '-0.012em' }}
          >
            Líneas de trabajo.
          </h2>
          <p className="font-body text-[14px] md:text-[14.5px] leading-[1.7] md:leading-[1.75] text-ink-muted mt-5 max-w-[46ch]">
            Cuatro formatos complementarios para sostener procesos docentes, desde la
            inmersión intensiva hasta la formación asincrónica con seguimiento.
          </p>
        </div>
        <a
          href="#servicios"
          className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted hover:text-ink border-b border-hairline hover:border-ink transition-colors duration-300 pb-0.5 self-start md:self-auto shrink-0"
        >
          Ver todos los servicios →
        </a>
      </div>

      {/* Cards grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-hairline border border-hairline">
        {SERVICIOS.map((s) => (
          <a
            key={s.num}
            href={s.href}
            className="group relative bg-paper p-6 md:p-8 flex flex-col gap-5 md:gap-6 overflow-hidden hover:bg-paper-deep transition-colors duration-300"
          >
            {/* Pedagogical decoration — subtle, shifts on hover */}
            <div
              aria-hidden="true"
              className="absolute right-4 top-10 text-ink pointer-events-none transition-all duration-500 group-hover:opacity-[0.10] group-hover:-translate-y-1 group-hover:translate-x-1"
              style={{
                width: 'clamp(64px, 6vw, 96px)',
                opacity: 0.045,
              }}
            >
              {s.icon}
            </div>

            <span
              className="relative z-10 font-display font-light italic text-ink/12 leading-none"
              style={{ fontSize: 'clamp(40px, 4vw, 56px)' }}
              aria-hidden="true"
            >
              {s.num}
            </span>

            <div className="relative z-10 flex-1 space-y-3">
              <h3 className="font-display font-light text-ink text-[17px] md:text-[18px] leading-[1.25]">
                {s.title}
              </h3>
              <p className="font-body text-[12.5px] md:text-[13px] leading-[1.7] text-ink-muted">
                {s.desc}
              </p>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[8px] uppercase tracking-[0.18em] text-ink-muted border border-hairline px-2 py-1 bg-paper/80 backdrop-blur-[1px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span
                className="font-mono text-[11px] text-ink-muted group-hover:text-amber group-hover:translate-x-1 transition-all duration-300 shrink-0"
                aria-hidden="true"
              >
                →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
