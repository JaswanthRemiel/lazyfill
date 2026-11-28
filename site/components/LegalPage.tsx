import type { ReactNode } from 'react';

export const UPDATED = '20 November 2026';
export const REPO = 'https://github.com/JaswanthRemiel/lazyfill';

/** Plain reading layout shared by the privacy policy and terms. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="relative overflow-hidden bg-blue text-on-blue">
        <div aria-hidden="true" className="halftone fade-down pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-[46rem] px-4 pt-10 pb-12 sm:px-6">
          <a href="/" className="font-mono text-[13px] text-on-blue-muted hover:text-on-blue">&larr; lazyfill</a>
          <h1 className="mt-8 font-pixel text-[44px] leading-none sm:text-[56px]">{title}</h1>
          <p className="mt-4 font-mono text-[12px] text-on-blue">Last updated {UPDATED}.</p>
        </div>
      </header>
      <main className="mx-auto max-w-[46rem] px-4 pt-6 pb-20 text-[16px] leading-relaxed sm:px-6 [&_a]:text-blue [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:mb-2 [&_h2]:text-[19px] [&_h2]:font-medium [&_li]:my-1 [&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:marker:text-blue">
        {children}
      </main>
    </div>
  );
}
