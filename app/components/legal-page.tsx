import type { ReactNode } from 'react';
import { getMergedWebsiteContent } from '@/lib/getWebsiteContent';
import { getLandingSettings } from '@/lib/getLandingSettings';
import { PublicHeader, PublicFooter } from '@/app/components/public-shell';

export type LegalSection = { heading: string; body: ReactNode };

/** Shared layout for the public Terms, Privacy and Payments & refunds pages. */
export async function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  const [content, settings] = await Promise.all([getMergedWebsiteContent(), getLandingSettings()]);
  const email = settings?.address?.email?.trim();
  return (
    <div className="qw-soft-bg min-h-screen">
      <PublicHeader settings={settings} />
      <main className="mx-auto max-w-3xl px-4 pb-20 pt-10 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Legal</p>
        <h1 className="font-display mt-2 text-3xl font-semibold text-brand-950 sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: {updated}</p>
        <p className="mt-5 text-gray-700">{intro}</p>
        <nav aria-label="On this page" className="mt-6 rounded-2xl border border-brand-100 bg-white/70 p-4 text-sm">
          <ol className="list-decimal space-y-1 pl-5 text-brand-800">
            {sections.map((s, i) => (
              <li key={s.heading}>
                <a href={`#s${i + 1}`} className="hover:underline">{s.heading}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-8 space-y-8">
          {sections.map((s, i) => (
            <section key={s.heading} id={`s${i + 1}`} className="scroll-mt-24">
              <h2 className="font-display text-xl font-semibold text-brand-950">{i + 1}. {s.heading}</h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-gray-700 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">{s.body}</div>
            </section>
          ))}
        </div>
        <p className="mt-10 rounded-2xl border border-brand-100 bg-white/70 p-4 text-sm text-gray-700">
          Questions about this page? Contact us{email ? <> at <a className="font-medium text-brand-700 underline" href={`mailto:${email}`}>{email}</a></> : ' through the contact section on our home page'}.
        </p>
      </main>
      <PublicFooter settings={settings} content={content} />
    </div>
  );
}
