import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import Petal from '../components/Petal.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Sparkles from '../components/Sparkles.jsx';

const EMAIL = 'maramkhalid678@gmail.com';
const YEAR = new Date().getFullYear();

function Field({ label, name, type = 'text', placeholder, textarea, required, autoComplete }) {
  const cls =
    'w-full bg-white/55 border border-blush-200/60 rounded-2xl px-4 py-3 text-[15px] text-blush-800 placeholder:text-blush-700/75 focus:outline-none focus:border-blush-400 focus:bg-white/80 transition';
  const shared = { name, placeholder, required, autoComplete };
  return (
    <label className="block">
      <span className="eyebrow block mb-2">
        {label}
        {!required && <span className="normal-case tracking-normal text-blush-700/80"> (optional)</span>}
      </span>
      {textarea ? (
        <textarea rows={5} className={cls + ' resize-none'} {...shared} />
      ) : (
        <input type={type} className={cls} {...shared} />
      )}
    </label>
  );
}

const LINKS = [
  { icon: Icon.mail,     site: 'Email',    sub: EMAIL,               href: `mailto:${EMAIL}`,                              grad: 'linear-gradient(135deg,#E380A0,#9F3F61)', wide: true },
  { icon: Icon.linkedin, site: 'LinkedIn', sub: 'Profile · CV',      href: 'https://linkedin.com/in/maram-khalid-mohamed', grad: 'linear-gradient(135deg,#9F3F61,#6E2A45)', external: true },
  { icon: Icon.kaggle,   site: 'Kaggle',   sub: 'Notebooks · Comps', href: 'https://kaggle.com/maramkhalid67',             grad: 'linear-gradient(135deg,#E5C9A8,#D4A574)', external: true },
];

const FLOATING_PETALS = [
  { t: 10, l: 6,  s: 26, c: '#F1A8BD', d: 0 },
  { t: 80, l: 90, s: 22, c: '#E380A0', d: 1.2 },
  { t: 30, l: 88, s: 18, c: '#D4A574', d: 2.4 },
];

export default function Contact() {
  const [opened, setOpened] = useState(false);

  // The site is static, so there is no server to post to: the form composes
  // the note in the visitor's own email app, addressed to Maram.
  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (key) => String(data.get(key) ?? '').trim();
    const name = value('name');
    const subject = value('subject') || `Portfolio note from ${name}`;
    const body = `${value('message')}\n\n— ${name}\n${value('email')}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <section id="contact" className="section relative py-20 md:py-24">
      <Sparkles count={10} />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {FLOATING_PETALS.map((p, i) => (
          <div
            key={i}
            className="absolute"
            style={{ top: `${p.t}%`, left: `${p.l}%`, animation: `sway ${5 + i}s ease-in-out ${p.d}s infinite alternate` }}
          >
            <Petal size={p.s} color={p.c} />
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10 relative">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's build something"
          italic="thoughtful"
          align="center"
          blurb="Open to AI/ML roles, research collaborations and freelance briefs in healthcare AI, multi-agent systems and NLP."
        />

        <div className="mt-14 grid md:grid-cols-12 gap-6">
          <Reveal className="md:col-span-5">
            <div className="glass rounded-3xl p-8 h-full flex flex-col">
              <div className="display text-2xl text-blush-800">Find me online</div>
              <div className="mt-1 text-sm text-blush-700/80">Tap a card to open.</div>

              <div className="mt-7 grid grid-cols-2 gap-3 flex-1">
                {LINKS.map((it) => {
                  const I = it.icon;
                  return (
                    <a
                      key={it.site}
                      href={it.href}
                      {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={`group relative glass-soft rounded-2xl p-5 flex flex-col gap-3 hover:bg-white/90 transition-all overflow-hidden ${
                        it.wide ? 'col-span-2' : ''
                      }`}
                    >
                      <div
                        className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-60 transition-opacity"
                        style={{ background: 'radial-gradient(circle, rgba(241,168,189,0.6), transparent 70%)' }}
                      />
                      <div className="relative flex items-start justify-between">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center text-white transition-transform group-hover:scale-110 group-hover:rotate-3"
                          style={{ background: it.grad, boxShadow: '0 10px 24px -10px rgba(159,63,97,0.55)' }}
                        >
                          <I width={20} height={20} />
                        </div>
                        <Icon.arrow
                          width={16}
                          height={16}
                          className="text-blush-600 -rotate-45 opacity-40 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition"
                        />
                      </div>
                      <div className="relative min-w-0">
                        <div className="font-semibold text-blush-800 text-[17px] tracking-tight">{it.site}</div>
                        {it.wide ? (
                          <div className="text-[13px] text-blush-700/80 mt-0.5 break-all">{it.sub}</div>
                        ) : (
                          <div className="text-[11px] tracking-wider uppercase text-blush-700/80 mt-0.5">{it.sub}</div>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>

              <div
                className="mt-4 flex items-center gap-3 px-4 py-3 rounded-2xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(212,165,116,0.15), rgba(227,128,160,0.12))',
                  border: '1px solid rgba(212,165,116,0.35)',
                }}
              >
                <Icon.pin width={16} height={16} className="text-blush-600 shrink-0" />
                <div className="text-[13px] text-blush-800">
                  Working from <span className="font-semibold">Cairo, Egypt</span>
                  <span className="text-blush-700/80"> · Open to remote globally</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="md:col-span-7">
            <form onSubmit={onSubmit} className="glass rounded-3xl p-8 h-full">
              <div className="display text-2xl text-blush-800">Send a note</div>
              <div className="mt-1 text-sm text-blush-700/80">I read every message — promise.</div>

              <div className="mt-7 grid sm:grid-cols-2 gap-4">
                <Field label="Your name" name="name" placeholder="e.g. Layla" required autoComplete="name" />
                <Field label="Email" name="email" type="email" placeholder="hello@you.com" required autoComplete="email" />
              </div>
              <div className="mt-4">
                <Field label="Subject" name="subject" placeholder="Multi-agent project · collaboration · etc." />
              </div>
              <div className="mt-4">
                <Field label="Message" name="message" placeholder="Tell me a little about what you're building…" textarea required />
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
                <div className="text-[12px] text-blush-700/80 max-w-xs">
                  Opens your email app with the note ready to send · typical reply within 24 hours.
                </div>
                <button
                  type="submit"
                  className="btn-primary inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm tracking-wide"
                >
                  Send message <Icon.arrow width={16} height={16} />
                </button>
              </div>

              <div role="status" aria-live="polite">
                {opened && (
                  <div
                    className="mt-5 px-4 py-3 rounded-2xl text-[13px] text-blush-800 leading-relaxed"
                    style={{
                      background: 'linear-gradient(135deg, rgba(212,165,116,0.15), rgba(227,128,160,0.12))',
                      border: '1px solid rgba(212,165,116,0.35)',
                    }}
                  >
                    Your email app should now be open with the note ready — press send there to deliver it. If nothing
                    opened, write to{' '}
                    <a href={`mailto:${EMAIL}`} className="font-semibold underline underline-offset-2 break-all">
                      {EMAIL}
                    </a>
                    .
                  </div>
                )}
              </div>
            </form>
          </Reveal>
        </div>

        <div className="mt-20 pt-8 border-t border-blush-200/50 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#E380A0,#9F3F61)' }}
            >
              <Petal size={18} color="#FFFFFF" />
            </div>
            <div>
              <div className="display text-lg text-blush-800 leading-none">Maram Khalid</div>
              <div className="text-[11px] tracking-wider uppercase text-blush-700/80 mt-1">AI Engineer · Cairo</div>
            </div>
          </div>
          <div className="text-[12px] text-blush-700/80">
            © {YEAR} · Crafted with intention, blush gradients & a little caffeine.
          </div>
        </div>
      </div>
    </section>
  );
}
