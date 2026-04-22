import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../lib/gsap';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Logo } from './Logo';

type Page = 'inicio' | 'nosotros';

const NAV_ITEMS: { label: string; page: Page | null }[] = [
  { label: 'Inicio',        page: 'inicio'   },
  { label: 'Nosotros',      page: 'nosotros' },
  { label: 'Investigación', page: null       },
  { label: 'Publicaciones', page: null       },
];

type NavProps = {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  logoAnimKey?: number;
};

export function Nav({ currentPage, onNavigate, logoAnimKey = 0 }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? window.scrollY / total : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while drawer is open
  useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [menuOpen]);

  // Close with ESC
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  function handleMobileNav(page: Page | null) {
    if (page) onNavigate(page);
    setMenuOpen(false);
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-[background,border] duration-500 ${
          scrolled
            ? 'bg-paper/85 border-b border-hairline'
            : 'bg-paper/40 border-b border-transparent'
        }`}
        style={{
          backdropFilter: 'blur(16px) saturate(1.05)',
          WebkitBackdropFilter: 'blur(16px) saturate(1.05)',
        }}
      >
        <div className="max-w-[1400px] mx-auto flex items-center justify-between h-[64px] md:h-[76px] px-5 md:px-10 lg:px-14">
          <a
            href="#"
            className="flex items-center gap-3 md:gap-3.5 group shrink-0"
            aria-label="Empoderamiento Docente — Inicio"
          >
            <Logo
              key={logoAnimKey}
              size={44}
              className="md:!w-[52px] md:!h-[52px] transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="hidden md:flex flex-col leading-[1.1] border-l border-hairline pl-3.5">
              <span className="font-display text-[13px] font-medium text-ink tracking-[0.01em]">
                Empoderamiento Docente
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink-muted">
                Est. Latinoamérica
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.page === currentPage;
              return (
                <button
                  key={item.label}
                  onClick={() => item.page && onNavigate(item.page)}
                  className={`relative font-body text-[12.5px] uppercase tracking-[0.14em] px-3 py-2 transition-colors duration-300 cursor-pointer bg-transparent border-0 ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-3 right-3 -bottom-0.5 h-[1px] bg-amber origin-left transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Right cluster */}
          <div className="flex items-center gap-2.5 md:gap-3">
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden relative w-11 h-11 flex items-center justify-center border border-hairline bg-paper/60 hover:border-ink/30 transition-colors cursor-pointer"
            >
              <span className="sr-only">{menuOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
              <span className="relative w-5 h-4 flex flex-col justify-between" aria-hidden="true">
                <span
                  className={`block h-[1.2px] bg-ink origin-center transition-transform duration-400 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                    menuOpen ? 'translate-y-[7px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1.2px] bg-ink transition-opacity duration-200 ${
                    menuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-[1.2px] bg-ink origin-center transition-transform duration-400 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                    menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        <div className="relative h-px bg-transparent overflow-hidden">
          <div
            ref={progressRef}
            className="absolute inset-y-0 left-0 right-0 bg-amber origin-left"
            style={{ transform: 'scaleX(0)' }}
            aria-hidden="true"
          />
        </div>
      </header>

      {/* Mobile drawer */}
      <MobileDrawer
        open={menuOpen}
        currentPage={currentPage}
        navItems={NAV_ITEMS}
        onSelect={handleMobileNav}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}

/* ─────────────────────────────  DRAWER  ─────────────────────────── */

interface MobileDrawerProps {
  open: boolean;
  currentPage: Page;
  navItems: { label: string; page: Page | null }[];
  onSelect: (page: Page | null) => void;
  onClose: () => void;
}

function MobileDrawer({ open, currentPage, navItems, onSelect, onClose }: MobileDrawerProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const glyphRef = useRef<HTMLSpanElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // Keep mounted during close animation
  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useGSAP(
    () => {
      if (!mounted) return;
      const backdrop = backdropRef.current;
      const panel = panelRef.current;
      const items = itemsRef.current?.querySelectorAll('[data-drawer-item]');
      const footer = footerRef.current;
      const eyebrow = eyebrowRef.current;
      const glyph = glyphRef.current;
      if (!backdrop || !panel) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (open) {
        gsap.set(panel, { display: 'flex' });
        gsap.set(backdrop, { display: 'block' });

        const tl = gsap.timeline();

        if (prefersReduced) {
          tl.set(backdrop, { opacity: 1 });
          tl.set(panel, { xPercent: 0, opacity: 1 });
          if (items) tl.set(items, { opacity: 1, y: 0 });
          if (footer) tl.set(footer, { opacity: 1, y: 0 });
          if (eyebrow) tl.set(eyebrow, { opacity: 1, y: 0 });
          if (glyph) tl.set(glyph, { opacity: 0.035 });
          return;
        }

        tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' }, 0);
        tl.fromTo(
          panel,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.55, ease: 'expo.out' },
          0,
        );
        if (eyebrow) {
          tl.fromTo(
            eyebrow,
            { opacity: 0, y: -10 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
            0.25,
          );
        }
        if (items && items.length) {
          tl.fromTo(
            items,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: 'power3.out' },
            0.28,
          );
        }
        if (footer) {
          tl.fromTo(
            footer,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
            0.55,
          );
        }
        if (glyph) {
          tl.fromTo(
            glyph,
            { opacity: 0 },
            { opacity: 0.06, duration: 1.2, ease: 'power2.out' },
            0.1,
          );
        }
      } else {
        const tl = gsap.timeline({
          onComplete: () => {
            if (panel) panel.style.display = 'none';
            if (backdrop) backdrop.style.display = 'none';
            setMounted(false);
          },
        });
        tl.to(panel, { xPercent: 100, duration: 0.45, ease: 'power3.in' }, 0);
        tl.to(backdrop, { opacity: 0, duration: 0.3, ease: 'power2.in' }, 0.1);
      }
    },
    { dependencies: [open, mounted] },
  );

  if (!mounted) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm md:hidden"
        style={{ display: 'none', opacity: 0 }}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        id="mobile-drawer"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal"
        className="fixed top-0 right-0 bottom-0 z-50 w-[min(88vw,420px)] bg-paper flex-col md:hidden overflow-y-auto"
        style={{
          display: 'none',
          transform: 'translateX(100%)',
          boxShadow: '-24px 0 60px -18px rgba(10, 10, 10, 0.18)',
        }}
      >
        {/* Ambient glyph watermark */}
        <span
          ref={glyphRef}
          aria-hidden="true"
          className="pointer-events-none absolute select-none font-display italic font-light text-ink leading-none"
          style={{
            right: '-4vw',
            bottom: '-6vh',
            fontSize: 'clamp(260px, 60vw, 440px)',
            opacity: 0,
          }}
        >
          π
        </span>

        {/* Header row: eyebrow + close */}
        <div
          ref={eyebrowRef}
          className="relative flex items-center justify-between px-6 pt-7 pb-5 border-b border-hairline"
          style={{ opacity: 0 }}
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-amber" aria-hidden="true" />
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber">
              Menú · Navegación
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar menú"
            className="w-10 h-10 flex items-center justify-center text-ink hover:text-amber transition-colors cursor-pointer -mr-2"
          >
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none" aria-hidden="true">
              <path
                d="M4 4L16 16M16 4L4 16"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Nav items — editorial big type */}
        <nav ref={itemsRef} className="relative z-10 flex-1 px-6 py-10 md:py-14">
          <ol className="space-y-0">
            {navItems.map((item, i) => {
              const isActive = item.page === currentPage;
              const isDisabled = item.page === null;
              return (
                <li
                  key={item.label}
                  data-drawer-item
                  className="border-b border-hairline last:border-b-0"
                >
                  <button
                    onClick={() => !isDisabled && onSelect(item.page)}
                    disabled={isDisabled}
                    className={`group w-full flex items-center justify-between gap-4 py-5 text-left bg-transparent border-0 cursor-pointer ${
                      isDisabled ? 'cursor-not-allowed' : ''
                    }`}
                  >
                    <span className="flex items-baseline gap-4 min-w-0">
                      <span
                        className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/30 shrink-0"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display font-light leading-[1.05] truncate ${
                          isActive ? 'text-ink italic' : isDisabled ? 'text-ink/35' : 'text-ink group-hover:italic group-hover:text-amber'
                        } transition-all duration-300`}
                        style={{ fontSize: 'clamp(28px, 7vw, 40px)', letterSpacing: '-0.012em' }}
                      >
                        {item.label}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 flex items-center gap-2 ${
                        isActive
                          ? 'text-amber'
                          : isDisabled
                          ? 'text-ink/20'
                          : 'text-ink/40 group-hover:text-amber'
                      } transition-colors duration-300`}
                      aria-hidden="true"
                    >
                      {isDisabled && (
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.22em]">
                          Pronto
                        </span>
                      )}
                      {!isDisabled && (
                        <svg
                          viewBox="0 0 12 12"
                          className={`w-3 h-3 transition-transform duration-500 ${
                            isActive ? 'translate-x-0' : 'group-hover:translate-x-1'
                          }`}
                          fill="none"
                        >
                          <path
                            d="M1 11L11 1M11 1H4M11 1V8"
                            stroke="currentColor"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Footer — language + signature */}
        <div
          ref={footerRef}
          className="relative z-10 px-6 pt-6 pb-8 border-t border-hairline bg-paper-deep/40"
          style={{ opacity: 0 }}
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-ink-muted">
              Idioma
            </span>
            <LanguageSwitcher />
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-4 border-t border-hairline">
            {['AR', 'MX', 'CL', 'CO', 'CR'].map((c) => (
              <span
                key={c}
                className="font-mono text-[9px] uppercase tracking-[0.22em] text-ink-muted"
              >
                {c}
              </span>
            ))}
            <span className="flex-1" />
            <span className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-ink/40">
              Est. 2010
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
