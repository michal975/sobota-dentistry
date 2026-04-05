"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { use, useState } from "react";
import { procedures } from "@/lib/data";

// ─── FAQ Accordion Item ────────────────────────────────────────────────────
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-surface-variant/40 last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        aria-expanded={open}
      >
        <span className="text-sm md:text-base font-label font-medium text-on-surface group-hover:text-primary transition-colors">
          {q}
        </span>
        <span
          className={`material-symbols-outlined text-primary flex-shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        >
          expand_more
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-sm text-on-surface-variant leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────
export default function ZaleceniaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const data = procedures[slug];

  if (!data) {
    notFound();
  }

  return (
    <>
      <main className="pb-24 md:pb-0">
        {/* ─── Hero Header ──────────────────────────────── */}
        <section className="relative min-h-[320px] md:min-h-[380px] flex items-end overflow-hidden px-6 md:px-8 pt-24 pb-10 md:pb-14">
          {/* gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-container via-surface to-surface-container-low z-0" />
          {/* decorative orbs */}
          <div
            aria-hidden="true"
            className="absolute top-16 right-0 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none z-0"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-1/4 w-48 h-48 rounded-full bg-secondary/10 blur-3xl pointer-events-none z-0"
          />

          <div className="relative z-10 w-full max-w-4xl mx-auto">
            {/* breadcrumb */}
            <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-5">
              <Link href="/" className="hover:text-primary transition-colors">
                Strona główna
              </Link>
              <span className="material-symbols-outlined text-xs">
                chevron_right
              </span>
              <Link
                href="/#kategorie"
                className="hover:text-primary transition-colors"
              >
                Zabiegi
              </Link>
              <span className="material-symbols-outlined text-xs">
                chevron_right
              </span>
              <span className="text-primary">{data.title}</span>
            </div>

            <span className="inline-block text-xs font-label font-semibold tracking-widest uppercase text-secondary mb-3">
              {data.category}
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl text-on-surface mb-4 leading-tight">
              {data.title}
            </h1>
            <p className="text-sm md:text-base text-on-surface-variant max-w-2xl leading-relaxed">
              {data.subtitle}
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-6 md:px-8 py-12 md:py-16 space-y-14 md:space-y-20">
          {/* ─── Timeline ──────────────────────────────────── */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary text-2xl">
                timeline
              </span>
              <h2 className="font-headline text-xl md:text-2xl text-on-surface">
                Oś czasu rekonwalescencji
              </h2>
            </div>

            <div className="relative">
              {/* vertical line */}
              <div className="absolute left-5 top-6 bottom-6 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent hidden sm:block" />

              <div className="space-y-6">
                {data.timeline.map((step, i) => (
                  <div key={i} className="flex gap-4 sm:gap-6 items-start">
                    {/* dot */}
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center z-10">
                      <span className="text-primary font-label text-xs font-bold">
                        {i + 1}
                      </span>
                    </div>
                    {/* content */}
                    <div className="flex-1 glass-card rounded-xl p-4 md:p-5 border border-surface-variant/40">
                      <div className="flex items-baseline gap-3 flex-wrap mb-2">
                        <span className="font-label text-xs font-semibold tracking-wider uppercase text-secondary">
                          {step.title}
                        </span>
                        <span className="font-headline text-base text-on-surface font-medium">
                          {step.subtitle}
                        </span>
                      </div>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── Bento Grid: DOS & DON'TS ─────────────────── */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary text-2xl">
                checklist
              </span>
              <h2 className="font-headline text-xl md:text-2xl text-on-surface">
                Co robić i czego unikać
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {/* DO column */}
              <div className="bg-surface-container rounded-xl border border-green-500/20 overflow-hidden">
                <div className="flex items-center gap-2 px-5 py-4 border-b border-green-500/20 bg-green-500/5">
                  <span className="material-symbols-outlined text-green-400 text-xl leading-none">
                    check_circle
                  </span>
                  <span className="font-label font-semibold text-green-400 text-sm tracking-wide">
                    Zalecane
                  </span>
                </div>
                <ul className="p-5 space-y-3">
                  {data.dos.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-green-400/70 text-base leading-none mt-0.5 flex-shrink-0">
                        done
                      </span>
                      <span className="text-sm text-on-surface-variant leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* DON'T column */}
              <div className="bg-error-container/20 rounded-xl border border-error/20 overflow-hidden">
                <div className="flex items-center gap-2 px-5 py-4 border-b border-error/20 bg-error/5">
                  <span className="material-symbols-outlined text-error text-xl leading-none">
                    cancel
                  </span>
                  <span className="font-label font-semibold text-error text-sm tracking-wide">
                    Unikaj
                  </span>
                </div>
                <ul className="p-5 space-y-3">
                  {data.donts.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-error/70 text-base leading-none mt-0.5 flex-shrink-0">
                        close
                      </span>
                      <span className="text-sm text-error/80 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ─── FAQ Accordion ─────────────────────────────── */}
          {data.faq.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary text-2xl">
                  quiz
                </span>
                <h2 className="font-headline text-xl md:text-2xl text-on-surface">
                  Najczęstsze pytania
                </h2>
              </div>
              <div className="glass-card rounded-xl border border-surface-variant/40 px-5 md:px-6">
                {data.faq.map((item, i) => (
                  <FaqItem key={i} q={item.q} a={item.a} />
                ))}
              </div>
            </section>
          )}

          {/* ─── CTA block (desktop) ───────────────────────── */}
          <section className="glass-card rounded-2xl border border-primary/20 p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8">
            <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-primary text-3xl leading-none">
                support_agent
              </span>
            </div>
            <div className="text-center md:text-left flex-1">
              <h3 className="font-headline text-lg text-on-surface mb-1">
                Masz pytania lub odczuwasz ból?
              </h3>
              <p className="text-sm text-on-surface-variant">
                Twój Opiekun Pacjenta jest dostępny 24/7. Zadzwoń lub napisz —
                odpiszemy natychmiast.
              </p>
            </div>
            <a
              href="tel:+48601787004"
              className="flex-shrink-0 inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-lg leading-none">
                phone
              </span>
              601 787 004
            </a>
          </section>
        </div>
      </main>

      {/* ─── Mobile Sticky Bottom Bar ─────────────────────────────────── */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-low/95 backdrop-blur-xl border-t border-surface-variant/40 px-4 py-3 safe-area-inset-bottom">
        <a
          href="tel:+48601787004"
          className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 rounded-xl font-medium text-sm active:opacity-80 transition-opacity"
        >
          <span className="material-symbols-outlined text-xl leading-none">
            phone
          </span>
          Pytania lub ból? Napisz do Opiekuna
        </a>
      </div>
    </>
  );
}
