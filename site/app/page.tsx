import {
  ArrowRight, ArrowUpRight, ClipboardList, Database, EyeOff, FileScan, Hand, Layers, Lock, MessageSquareText, Sparkles, Zap,
} from 'lucide-react';
import Image from 'next/image';
import { DemoVideo } from '../components/DemoVideo';
import type { ReactNode } from 'react';

const REPO = 'https://github.com/JaswanthRemiel/lazyfill';
const SETUP = `${REPO}/blob/main/docs/SETUP.md`;

const PLATFORMS = [
  'Workday', 'Greenhouse', 'Lever', 'Ashby', 'SmartRecruiters', 'Workable', 'iCIMS', 'Jobvite', 'BambooHR', 'Rippling',
  'Recruitee', 'Teamtailor', 'Personio', 'Breezy HR', 'JazzHR', 'Paylocity', 'Comeet', 'ADP',
];

/* ---------- small pieces ---------- */

function Logo({ className = 'size-6', invert = false }: { className?: string; invert?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="5" className={invert ? 'fill-white' : 'fill-blue'} />
      <path d="M13.2 4.2 6.6 13h4.5l-.9 6.8 7.2-9.2h-4.6l.4-6.4Z" className={invert ? 'fill-blue' : 'fill-white'} />
    </svg>
  );
}

function GitHubMark({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

/* Square, monospaced buttons: white on blue for the main action, ink for the second. */
const btnBase = 'inline-flex items-center justify-center gap-2 font-mono text-[14px] tracking-tight transition-[transform,background-color,color] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2';
const btnLight = `${btnBase} h-11 bg-white px-5 text-ink hover:bg-white/85 focus-visible:outline-white`;
const btnInk = `${btnBase} h-11 bg-ink px-5 text-white hover:bg-ink/80 focus-visible:outline-white`;

/** The page sits in a framed column, like a printed sheet with ruled margins. */
function Frame({ id, children, className = '', blue = false }: { id?: string; children: ReactNode; className?: string; blue?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-28 ${blue ? 'bg-blue text-on-blue' : ''}`}>
      <div className={`mx-auto w-full max-w-6xl border-x px-4 sm:px-8 ${blue ? 'border-line-on-blue' : 'border-border'} ${className}`}>{children}</div>
    </section>
  );
}

function Eyebrow({ children, onBlue = false }: { children: ReactNode; onBlue?: boolean }) {
  return <p className={`font-mono text-[12px] tracking-[0.08em] uppercase ${onBlue ? 'text-on-blue-muted' : 'text-blue'}`}>{children}</p>;
}

const pixelH2 = 'font-pixel text-[38px] leading-[1.02] tracking-[-0.01em] sm:text-[52px]';

/* ---------- sections ---------- */

function Nav() {
  return (
    <header className="sticky top-0 z-30 bg-blue text-on-blue">
      <div className="mx-auto max-w-6xl border-x border-b border-line-on-blue">
        <nav className="flex h-14 items-center gap-6 px-4 sm:px-8" aria-label="Main">
          <a href="#top" className="inline-flex items-center gap-2 text-[18px] font-medium tracking-tight">
            <Logo invert className="size-[22px]" /> lazyfill
          </a>
          <div className="ml-auto hidden items-center gap-7 text-[14px] text-on-blue-muted md:flex">
            <a className="hover:text-on-blue" href="#features">Features</a>
            <a className="hover:text-on-blue" href="#how">How it works</a>
            <a className="hover:text-on-blue" href="#privacy">Privacy</a>
            <a className="hover:text-on-blue" href="#faq">FAQ</a>
          </div>
          <a href={REPO} className={`${btnLight} ml-auto h-9 px-3.5 text-[13px] md:ml-0`}><GitHubMark /> GitHub</a>
        </nav>
      </div>
      <div className="mx-auto flex max-w-6xl items-stretch border-x border-b border-line-on-blue text-[13px]">
        <a href={REPO} className="flex shrink-0 items-center gap-2.5 border-r border-line-on-blue px-4 py-3 sm:px-8">
          <span className="bg-white px-2 py-0.5 font-mono text-[11px] text-ink">FREE</span>
          <span className="hidden sm:inline">Open source, MIT licensed</span>
        </a>
        <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-10 py-3 pl-10 font-mono text-on-blue-muted" aria-label="Supported platforms">
            {[...PLATFORMS, ...PLATFORMS].map((p, i) => <li key={i} aria-hidden={i >= PLATFORMS.length}>{p}</li>)}
          </ul>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <div className="relative overflow-hidden bg-blue text-on-blue">
      <div aria-hidden="true" className="halftone fade-down pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl border-x border-line-on-blue px-4 pt-16 pb-14 sm:px-8 sm:pt-24">
        <h1 className="max-w-4xl animate-rise font-pixel text-[52px] leading-[0.98] tracking-[-0.01em] sm:text-[88px]">
          Apply in one click. Track every one.
        </h1>
        <p className="mt-7 max-w-xl animate-rise text-[17px] leading-relaxed text-on-blue-muted [animation-delay:80ms] sm:text-[19px]">
          lazyfill is a Chrome extension that fills job applications from your profile, remembers the answers you give,
          and tracks everything you apply to. Your data stays in your browser. No account, no server.
        </p>
        <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:140ms] sm:flex-row">
          <a href={REPO} className={btnLight}><GitHubMark className="size-[18px]" /> Get lazyfill</a>
          <a href={SETUP} className={btnInk}>Read the setup guide <ArrowRight className="size-4" /></a>
        </div>
        <p className="mt-5 font-mono text-[12px] text-on-blue">Chrome, Edge and Brave. Never submits a form for you.</p>
        <DemoVideo className="mt-14 animate-rise [animation-delay:200ms]" />
      </div>
    </div>
  );
}

function Intro() {
  return (
    <Frame className="grid gap-8 py-20 md:grid-cols-2 md:items-end md:py-24">
      <h2 className={pixelH2}>The autofill for the tenth application of the day.</h2>
      <p className="text-[17px] leading-relaxed text-muted-foreground md:pb-2">
        Fill contact details, work history and screening questions in one click, keep a tracker that fills itself in, and
        draft the long answers with your own AI key. Everything stays on your computer.
      </p>
    </Frame>
  );
}

const FEATURES: { icon: ReactNode; title: string; body: string }[] = [
  { icon: <Zap />, title: 'One-click autofill', body: 'Contact details, links, work history, education, skills, your resume and common screening questions, filled the way a person would type them.' },
  { icon: <Layers />, title: 'Repeating sections done right', body: '"Add another job" sections are filled one entry at a time, including month and year pickers, "currently work here" boxes and degree wording.' },
  { icon: <ClipboardList />, title: 'Application tracker', body: 'Every application you fill or submit is saved with company, role, link and status. Search, filter, add notes, export CSV or JSON.' },
  { icon: <MessageSquareText />, title: 'Remembers your answers', body: 'Answer a new question once and lazyfill fills it next time. Edit or delete any saved answer from the dashboard.' },
  { icon: <FileScan />, title: 'Import from your resume', body: 'Turn a PDF or image of your resume into a profile with your own AI key, then tick what to add on a review screen.' },
  { icon: <Sparkles />, title: 'Draft answers with AI', body: 'Select an open question, right-click, and get a draft based on your profile and the job. Legal and identity questions are left to you.' },
];

const SHOWCASE = [
  {
    src: '/screenshots/1-detects-the-application.png',
    alt: 'The panel opening by itself on a job application and naming the platform',
    eyebrow: 'Detect',
    title: 'It notices when you are on an application.',
    points: ['The panel opens by itself on application pages and names the platform.', 'Works inside embedded application forms on company career pages.', 'Click the toolbar icon to open it anywhere else.'],
  },
  {
    src: '/screenshots/3-tracks-every-application.png',
    alt: 'The dashboard listing tracked applications with their status',
    eyebrow: 'Track',
    title: 'A tracker that fills itself in.',
    points: ['Applications are recorded when you fill them and marked submitted when the confirmation page appears.', 'Set statuses from applied to offer, add notes, and filter.', 'Export a backup any time and restore it on another computer.'],
  },
  {
    src: '/screenshots/4-review-before-anything-is-added.png',
    alt: 'The resume import review screen with fields to tick before adding them',
    eyebrow: 'Import',
    title: 'Nothing is added until you say so.',
    points: ['Resume import reads the page layout and the text, and checks contact details and links against the file.', 'Blank fields are pre-ticked, differing values are not.', 'Anything you typed yourself is never replaced unless you choose it.'],
  },
  {
    src: '/screenshots/5-drafts-answers-with-ai.png',
    alt: 'A drafted answer to an open application question',
    eyebrow: 'Draft',
    title: 'A first draft for the long questions.',
    points: ['Select the question on the page and choose Generate with lazyfill.', 'Uses your profile and the job description, with your own Gemini or OpenAI key.', 'Edit the prompt it uses from Settings.'],
  },
];

const STEPS = [
  { title: 'Build and load', body: 'Clone the repository, run npm install and npm run build, and load the dist folder as an unpacked extension.', code: 'npm install && npm run build' },
  { title: 'Create a profile', body: 'Type it in or import it from your resume with your own AI key. No account to create; it is stored in your browser.', code: 'Dashboard > Profiles' },
  { title: 'Open an application', body: 'Pick a profile, press Autofill, review every field, and submit it yourself. lazyfill records it in your tracker.', code: 'Autofill' },
];

const PRIVACY = [
  { icon: <Database />, title: 'Stored in your browser', body: 'Profiles, resumes, applications and saved answers live in the extension\'s local storage on your computer. There is no account and no cloud copy.' },
  { icon: <EyeOff />, title: 'No servers, no tracking', body: 'There is no lazyfill backend. The code sends nothing to its authors and contains no analytics, trackers or ads.' },
  { icon: <Lock />, title: 'Keys stay in your browser', body: 'Your AI key is kept in the browser. AI requests go straight to the provider you chose, only when you use them.' },
  { icon: <Hand />, title: 'You stay in control', body: 'lazyfill never submits a form, never ticks consent boxes, and never saves passwords, ID numbers or dates of birth.' },
];

const FAQ = [
  { q: 'Is it free?', a: 'Yes. lazyfill is open source under the MIT license. AI features use your own Gemini or OpenAI key, billed by that provider, and are optional.' },
  { q: 'Do I need an AI key?', a: 'No. Autofill, saved answers and the tracker work without one. A key only adds resume import and drafted answers.' },
  { q: 'Where is my data stored?', a: 'Only in your browser, in the extension\'s local storage. Removing the extension deletes it, so use Settings > Export backup to keep a copy or move to another computer.' },
  { q: 'Is it in the Chrome Web Store?', a: 'Not at the moment. You build it from the repository and load it as an unpacked extension. The setup guide walks you through it.' },
  { q: 'Which browsers does it support?', a: 'Chromium based browsers, version 114 or newer: Chrome, Edge and Brave. Firefox and Safari are not supported.' },
  { q: 'Will it submit applications for me?', a: 'Never. It fills the form and stops. You review every field and press submit yourself.' },
  { q: 'What if a site is not on the list?', a: 'The general engine fills whatever it can match by label, name and accessibility attributes, and the questions it cannot answer are remembered once you type them.' },
];

/** A blue halftone card with a white product screen set into it, like the reference's UI insets. */
function ShowCard({ s, wide = false }: { s: (typeof SHOWCASE)[number]; wide?: boolean }) {
  return (
    <article className={`relative flex flex-col overflow-hidden bg-blue-deep text-on-blue ${wide ? 'md:col-span-2' : ''}`}>
      <div aria-hidden="true" className="halftone fade-up pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative p-4 sm:p-6">
        <div className="border border-line-on-blue bg-white/10 p-2">
          <Image src={s.src} alt={s.alt} width={1280} height={800} sizes={wide ? '(min-width: 1152px) 720px, 100vw' : '(min-width: 1152px) 360px, 100vw'} className="block h-auto w-full bg-white" />
        </div>
      </div>
      <div className="relative mt-auto px-5 pb-6 sm:px-7">
        <Eyebrow onBlue>{s.eyebrow}</Eyebrow>
        <h3 className="mt-2 text-[22px] leading-snug font-medium tracking-tight">{s.title}</h3>
        <ul className="mt-3 grid gap-1.5">
          {s.points.map((p) => <li key={p} className="text-[14px] leading-relaxed text-on-blue-muted">{p}</li>)}
        </ul>
      </div>
    </article>
  );
}

function Showcase() {
  return (
    <Frame className="pb-20">
      <div className="grid gap-4 md:grid-cols-3">
        <ShowCard s={SHOWCASE[0]} />
        <ShowCard s={SHOWCASE[1]} wide />
        <ShowCard s={SHOWCASE[2]} wide />
        <ShowCard s={SHOWCASE[3]} />
      </div>
    </Frame>
  );
}

function Features() {
  return (
    <Frame id="features" className="border-t py-20">
      <Eyebrow>Features</Eyebrow>
      <h2 className={`mt-3 max-w-3xl ${pixelH2}`}>Everything a job application asks for.</h2>
      <div className="mt-12 grid border-t border-l sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <article key={f.title} className="border-r border-b p-6 sm:p-7">
            <span className="flex size-10 items-center justify-center bg-blue text-on-blue [&>svg]:size-5" aria-hidden="true">{f.icon}</span>
            <h3 className="mt-6 text-[17px] font-medium tracking-tight">{f.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{f.body}</p>
          </article>
        ))}
      </div>
    </Frame>
  );
}

function How() {
  return (
    <Frame id="how" className="border-t py-20">
      <Eyebrow>How it works</Eyebrow>
      <h2 className={`mt-3 max-w-3xl ${pixelH2}`}>Set up once. Apply all week.</h2>
      <ol className="mt-12 grid border-t border-l md:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex flex-col border-r border-b p-6 sm:p-7">
            <span className="font-pixel text-[44px] leading-none text-blue">0{i + 1}</span>
            <h3 className="mt-6 text-[17px] font-medium tracking-tight">{s.title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
            <code className="mt-6 block bg-muted px-3 py-2 font-mono text-[13px]">{s.code}</code>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-[15px] text-muted-foreground">
        Every step, with checks and fixes for common problems, is in the <a className="text-foreground underline underline-offset-4 hover:text-blue" href={SETUP}>setup guide</a>.
      </p>
    </Frame>
  );
}

function Privacy() {
  return (
    <section id="privacy" className="relative scroll-mt-28 overflow-hidden bg-blue text-on-blue">
      <div aria-hidden="true" className="halftone fade-up pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl border-x border-line-on-blue px-4 py-20 sm:px-8 sm:py-24">
        <Eyebrow onBlue>Privacy by design</Eyebrow>
        <h2 className={`mt-3 max-w-3xl ${pixelH2}`}>Local-first, so nobody else holds your job search.</h2>
        <div className="mt-12 grid border-t border-l border-line-on-blue sm:grid-cols-2 lg:grid-cols-4">
          {PRIVACY.map((p) => (
            <div key={p.title} className="border-r border-b border-line-on-blue bg-blue/60 p-6 backdrop-blur-[2px]">
              <span className="flex size-10 items-center justify-center bg-white text-blue [&>svg]:size-5" aria-hidden="true">{p.icon}</span>
              <h3 className="mt-6 text-[16px] font-medium">{p.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-on-blue-muted">{p.body}</p>
            </div>
          ))}
        </div>
        <a href="/privacy" className="mt-8 inline-flex items-center gap-1.5 font-mono text-[13px] underline underline-offset-4">Read the privacy policy <ArrowUpRight className="size-3.5" /></a>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <Frame id="faq" className="grid gap-10 py-20 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className={`mt-3 ${pixelH2}`}>Questions, answered.</h2>
      </div>
      <div className="divide-y divide-border border-y lg:col-span-8">
        {FAQ.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="font-mono text-xl leading-none text-blue transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </Frame>
  );
}

function Cta() {
  return (
    <section className="relative overflow-hidden bg-blue text-on-blue">
      <div aria-hidden="true" className="halftone fade-down pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl border-x border-line-on-blue px-4 py-24 sm:px-8">
        <h2 className="max-w-3xl font-pixel text-[44px] leading-[1] sm:text-[68px]">Spend your time on the interview, not the form.</h2>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={REPO} className={btnLight}><GitHubMark className="size-[18px]" /> Get lazyfill</a>
          <a href={SETUP} className={btnInk}>Setup guide <ArrowRight className="size-4" /></a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-6 border-x border-white/15 px-4 py-10 text-[13px] text-white/60 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono">
          <span className="inline-flex items-center gap-2 font-sans text-[15px] font-medium text-white"><Logo className="size-5" /> lazyfill</span>
          <a className="hover:text-white" href={REPO}>Source code</a>
          <a className="hover:text-white" href={SETUP}>Setup guide</a>
          <a className="hover:text-white" href={`${REPO}/issues`}>Report an issue</a>
          <a className="hover:text-white" href={`${REPO}/blob/main/LICENSE`}>MIT license</a>
          <a className="hover:text-white" href="/privacy">Privacy policy</a>
          <a className="hover:text-white" href="/terms">Terms</a>
        </div>
        <p className="max-w-4xl leading-relaxed">
          lazyfill is an independent project. It is not affiliated with, endorsed by or sponsored by any employer, job board,
          applicant tracking system, browser vendor or AI provider. Product and company names belong to their owners and are
          used only to describe what lazyfill works with.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-background font-sans text-foreground">
      <a href="#features" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Showcase />
        <Features />
        <How />
        <Privacy />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
