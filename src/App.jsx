import { useState } from 'react';
import { contact, projects, skills, commands, steps } from './data';

const panel = 'min-w-0 rounded-2xl border border-sky-400/25 bg-slate-900/70 p-6 md:p-8 shadow-[0_0_48px_#6366f126]';
const code = 'overflow-x-auto whitespace-pre-wrap rounded-xl bg-black/70 p-5 font-mono text-sm leading-7 text-green-300';
const themes = { Cyan: 'none', Violet: 'hue-rotate(80deg)', Ember: 'hue-rotate(170deg)' };
const faces = [['React', 'rotateY(0deg)'], ['Node', 'rotateY(90deg)'], ['MongoDB', 'rotateY(180deg)'],
  ['SQL', 'rotateY(270deg)'], ['Socket.IO', 'rotateX(90deg)'], ['JS', 'rotateX(-90deg)']];

function Options({ items, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <button key={item} onClick={() => onChange(item)} aria-pressed={item === value}
          className={`min-h-12 flex-auto rounded-lg border border-sky-400/40 px-4 ${item === value ? 'bg-cyan-800' : ''}`}>
          {item}
        </button>
      ))}
    </div>
  );
}

function Project({ name, tag, image, url, text }) {
  const [broken, setBroken] = useState(false);
  return (
    <article className={`${panel} flex flex-col gap-4`}>
      <div className="flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-slate-800">
        {broken ? <span>Screenshot coming soon</span> :
          <img src={image} alt={`${name} screenshot`} onError={() => setBroken(true)} className="h-full w-full object-cover" />}
      </div>
      <p className="text-cyan-300">{tag}</p>
      <h3 className="text-3xl font-bold">{name}</h3>
      <p>{text}</p>
      {url && <a href={url} target="_blank" rel="noopener noreferrer"
        className="self-start rounded-lg border border-cyan-300 px-5 py-3">Visit website</a>}
    </article>
  );
}

export default function App() {
  const [theme, setTheme] = useState('Cyan');
  const [command, setCommand] = useState('whoami');
  const [skill, setSkill] = useState('React');
  const [step, setStep] = useState(0);
  const [, title, snippet] = steps[step];

  return (
    <div style={{ filter: themes[theme] }} className="min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_70%_0,#312e81,#050816_55%)] font-sans text-sky-100">
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-8">
        <nav className={`${panel} flex flex-wrap justify-between gap-4 !py-4`}>
          <strong>CK ◇ Neural interface</strong>
          <div className="flex gap-6 text-cyan-300"><a href="#sim">Simulator</a><a href="#work">Projects</a><a href="#contact">Contact</a></div>
        </nav>
        <Options items={Object.keys(themes)} value={theme} onChange={setTheme} />
        <div aria-hidden="true" className="overflow-hidden whitespace-nowrap border-y border-sky-400/25 py-3 font-mono text-cyan-300">
          <div className="inline-block animate-tick">{[...skills, ...skills].map(([s]) => `${s} ◇ `).join('')}</div>
        </div>

        <header className="grid min-h-[460px] items-center gap-8 md:grid-cols-[3fr_2fr]">
          <div className="flex flex-col gap-6">
            <p className="font-mono text-cyan-300">Chiagoziem Kizito, full-stack developer</p>
            <h1 className="bg-gradient-to-r from-white via-cyan-400 to-purple-400 bg-clip-text text-5xl font-bold leading-none text-transparent md:text-8xl">Engineering the live web.</h1>
            <p className="text-xl">Interfaces, APIs, data and real-time connections. Port Harcourt, Nigeria.</p>
          </div>
          <div aria-hidden="true" className="flex h-80 items-center justify-center [perspective:800px]">
            <div className="relative h-44 w-44 animate-cube [transform-style:preserve-3d]">
              {faces.map(([label, turn]) => (
                <div key={label} style={{ transform: `${turn} translateZ(88px)` }}
                  className="absolute inset-0 flex items-center justify-center border border-cyan-400 bg-cyan-400/10 text-2xl font-bold">{label}</div>
              ))}
            </div>
          </div>
        </header>

        <section id="sim" className={`${panel} flex flex-col gap-5`}>
          <h2 className="text-3xl font-bold">Full-stack request simulator</h2>
          <p>An illustration of how a live update travels through a web app.</p>
          <svg viewBox="0 0 1000 80" className="w-full" aria-hidden="true">
            <path d="M100 40H900" stroke="#22d3ee" strokeWidth="4" strokeDasharray="12 20" className="animate-flow" />
            {steps.map(([s], i) => <circle key={s} cx={100 + i * 266} cy="40" r={i === step ? 28 : 18}
              fill={i <= step ? '#0891b2' : '#050816'} stroke="#67e8f9" strokeWidth="3" />)}
          </svg>
          <Options items={steps.map(([s]) => s)} value={steps[step][0]} onChange={(v) => setStep(steps.findIndex(([s]) => s === v))} />
          <h3 className="text-2xl" aria-live="polite">{title}</h3>
          <pre className={code}>{snippet}</pre>
          <button onClick={() => setStep((step + 1) % steps.length)} className="min-h-12 self-start rounded-lg bg-cyan-700 px-5">Next step</button>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className={`${panel} flex flex-col gap-5`}>
            <h2 className="text-2xl font-bold">Command terminal</h2>
            <Options items={Object.keys(commands)} value={command} onChange={setCommand} />
            <pre aria-live="polite" className={`${code} min-h-40`}>{`> ${command}\n${commands[command]}`}</pre>
          </div>
          <div className={`${panel} flex flex-col gap-5`}>
            <h2 className="text-2xl font-bold">Skill core</h2>
            <div className="relative flex h-44 items-center justify-center">
              <div aria-hidden="true" className="absolute h-44 w-44 animate-spin rounded-full border-4 border-transparent border-y-cyan-400 [animation-duration:6s]" />
              <strong className="text-xl">{skill}</strong>
            </div>
            <Options items={skills.map(([s]) => s)} value={skill} onChange={setSkill} />
            <p aria-live="polite">{skills.find(([s]) => s === skill)[1]}</p>
          </div>
        </section>

        <section id="work" className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => <Project key={p.name} {...p} />)}
        </section>

        <footer id="contact" className={`${panel} text-center`}>
          <h2 className="text-3xl font-bold">Open a connection</h2>
          <div className="mt-4 flex flex-wrap justify-center gap-6">{contact.map((c) => <span key={c}>{c}</span>)}</div>
        </footer>
      </main>
      <div aria-hidden="true" className="h-48 animate-floor bg-[linear-gradient(#22d3ee55_1px,transparent_1px),linear-gradient(90deg,#22d3ee55_1px,transparent_1px)] bg-[size:64px_64px] [transform:perspective(300px)_rotateX(55deg)_scale(1.5)]" />
    </div>
  );
}
