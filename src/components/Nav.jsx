import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import Petal from './Petal.jsx';

const LINKS = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Contact', '#contact'],
];

const SECTION_IDS = ['home', ...LINKS.map(([, href]) => href.slice(1))];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);

  // One scroll handler drives both the blurred header and the active link.
  // The active section is the last one whose top has passed a line 35% down
  // the viewport, which works for sections of any height.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 20);

      const line = window.innerHeight * 0.35;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? SECTION_IDS[SECTION_IDS.length - 1] : current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled || open ? 'nav-blur py-3' : 'py-5'}`}>
      <div className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3 group">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:rotate-12"
            style={{ background: 'linear-gradient(135deg,#E380A0,#9F3F61)' }}
          >
            <Petal size={18} color="#FFFFFF" />
          </div>
          <div className="leading-none">
            <div className="display text-xl text-blush-800">
              Maram <span className="display-italic">K.</span>
            </div>
            <div className="text-[9.5px] tracking-[0.25em] uppercase text-blush-700/80 mt-0.5">AI Engineer</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 glass-soft rounded-full px-1.5 py-1.5">
          {LINKS.map(([label, href]) => {
            const id = href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-blush-700 hover:text-blush-600'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-full -z-0"
                    style={{
                      background: 'linear-gradient(135deg,#E380A0,#9F3F61)',
                      boxShadow: '0 8px 20px -8px rgba(159,63,97,0.55)',
                    }}
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            );
          })}
        </nav>

        <a
          href="assets/Maram_Khalid_CV.pdf"
          download
          className="hidden lg:inline-flex btn-primary items-center gap-2 px-5 py-2.5 rounded-full text-[13px] tracking-wide"
        >
          <Icon.download width={14} height={14} /> CV
        </a>

        <button
          type="button"
          className="lg:hidden btn-ghost rounded-full p-2.5"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="lg:hidden mx-6 mt-3 glass rounded-2xl p-4 flex flex-col">
          {LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`px-3 py-2.5 rounded-xl text-[15px] hover:bg-white/60 ${
                active === href.slice(1) ? 'text-blush-600 font-medium bg-white/50' : 'text-blush-800'
              }`}
            >
              {label}
            </a>
          ))}
          <a
            href="assets/Maram_Khalid_CV.pdf"
            download
            onClick={() => setOpen(false)}
            className="mt-2 btn-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm"
          >
            <Icon.download width={14} height={14} /> Download CV
          </a>
        </div>
      )}
    </header>
  );
}
