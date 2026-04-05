import Link from "next/link";
import Image from "next/image";
import { procedures, categoryMeta } from "@/lib/data";

// Group procedures by category, keeping only first procedure per category for the card
function getCategories() {
  const seen = new Set<string>();
  return Object.entries(procedures)
    .filter(([, proc]) => {
      if (seen.has(proc.category)) return false;
      seen.add(proc.category);
      return true;
    })
    .map(([slug, proc]) => ({
      slug,
      category: proc.category,
      meta: categoryMeta[proc.category],
    }));
}

// All procedure cards (one per slug)
function getAllProcedures() {
  return Object.entries(procedures).map(([slug, proc]) => ({
    slug,
    title: proc.title,
    category: proc.category,
    subtitle: proc.subtitle,
    meta: categoryMeta[proc.category],
  }));
}

export default function HomePage() {
  const allProcedures = getAllProcedures();

  return (
    <main>
      {/* ─── Hero ─── */}
      <section className="relative min-h-[680px] md:min-h-[716px] flex items-center overflow-hidden px-6 md:px-8 py-24">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent z-10" />
          <Image
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1920"
            alt="Gabinet stomatologiczny Sobota House of Dentistry"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>
        <div className="container mx-auto relative z-20 max-w-6xl">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-label font-semibold tracking-widest uppercase text-secondary mb-6">
              Premium Dental Care · Poznań
            </span>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl text-on-surface leading-tight mb-6 md:mb-8">
              Twój osobisty przewodnik po rekonwalescencji
            </h1>
            <p className="font-body text-base md:text-xl text-on-surface-variant leading-relaxed mb-10 md:mb-12 max-w-2xl">
              W Sobota House of Dentistry dbamy o Twój uśmiech nie tylko podczas
              zabiegu, ale i długo po nim. Wybierz swój zabieg i poznaj
              spersonalizowane zalecenia.
            </p>
            <a
              href="#kategorie"
              className="inline-flex items-center gap-2 bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 md:px-8 py-3 md:py-4 rounded-lg font-medium text-sm md:text-base hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-lg leading-none">
                arrow_downward
              </span>
              Rozpocznij proces opieki
            </a>
          </div>
        </div>
      </section>

      {/* ─── Procedures Grid ─── */}
      <section
        className="py-20 md:py-24 px-6 md:px-8 bg-surface-container-low"
        id="kategorie"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="mb-10 md:mb-12">
            <span className="text-xs font-label font-semibold tracking-widest uppercase text-secondary">
              Zalecenia pozabiegowe
            </span>
            <h2 className="font-headline text-3xl md:text-4xl text-on-surface mt-2">
              Wybierz kategorię zabiegu
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {allProcedures.map(({ slug, title, category, subtitle, meta }) => (
              <Link
                key={slug}
                href={`/zalecenia/${slug}`}
                className="glass-card group p-6 md:p-8 rounded-xl border border-surface-variant/40 hover:border-primary/30 hover:bg-surface-container-high transition-all duration-300 flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="material-symbols-outlined text-3xl text-primary">
                    {meta?.icon ?? "medical_services"}
                  </span>
                  <span className="material-symbols-outlined text-on-surface-variant/40 group-hover:text-primary/60 transition-colors text-lg">
                    arrow_forward
                  </span>
                </div>
                <span className="text-xs font-label font-semibold tracking-wider uppercase text-secondary mb-2">
                  {category}
                </span>
                <h3 className="font-headline text-lg md:text-xl mb-2 text-primary group-hover:text-on-background transition-colors">
                  {title}
                </h3>
                <p className="text-on-surface-variant text-sm leading-relaxed line-clamp-2 flex-1">
                  {subtitle}
                </p>
                <div className="mt-4 pt-4 border-t border-surface-variant/30">
                  <span className="text-xs text-primary/70 font-label font-medium">
                    Zobacz zalecenia →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Premium Care Section ─── */}
      <section className="py-24 md:py-32 px-6 md:px-8 overflow-hidden relative">
        {/* decorative blob */}
        <div
          aria-hidden="true"
          className="absolute -right-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none"
        />
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div className="order-2 lg:order-1">
            <span className="text-xs font-label font-semibold tracking-widest uppercase text-secondary mb-4 block">
              Opieka premium 24/7
            </span>
            <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl mb-6 md:mb-8 leading-tight text-on-surface">
              Wsparcie, które nie zasypia
            </h2>
            <p className="text-base md:text-lg text-on-surface-variant mb-8 md:mb-10 leading-relaxed">
              Twój osobisty Opiekun Pacjenta jest dostępny 24/7. Niezależnie od
              tego, czy masz pytanie o dietę po wybielaniu, czy martwi Cię
              gojenie po implancie — jesteśmy tu dla Ciebie.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+48601787004"
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-4 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-xl leading-none">
                  phone
                </span>
                Zadzwoń do Opiekuna
              </a>
              <a
                href="sms:+48601787004"
                className="inline-flex items-center justify-center gap-3 border border-primary/30 text-primary px-8 py-4 rounded-lg font-medium hover:bg-primary/10 transition-colors"
              >
                <span className="material-symbols-outlined text-xl leading-none">
                  chat
                </span>
                Napisz SMS
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative aspect-square rounded-2xl overflow-hidden shadow-2xl z-10">
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000"
              alt="Opiekun pacjenta Sobota House of Dentistry"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/40 to-transparent" />
            {/* Floating badge */}
            <div className="absolute bottom-6 left-6 right-6 glass-card rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-primary text-xl leading-none">
                  verified_user
                </span>
              </div>
              <div>
                <p className="text-xs font-label font-semibold text-on-surface">
                  Opiekun Pacjenta
                </p>
                <p className="text-xs text-on-surface-variant">
                  Dostępny 24/7 · 601 787 004
                </p>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-400 font-label">Online</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Trust Bar ─── */}
      <div className="bg-surface-container-low border-t border-surface-variant/30 py-10 px-6 md:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: "star", value: "5★", label: "Ocena pacjentów" },
            {
              icon: "schedule",
              value: "24/7",
              label: "Dostępność Opiekuna",
            },
            { icon: "location_on", value: "Poznań", label: "ul. Iwaszkiewicza 3" },
            {
              icon: "workspace_premium",
              value: "Premium",
              label: "Gabinet klasy premium",
            },
          ].map(({ icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-primary text-3xl">
                {icon}
              </span>
              <span className="font-headline text-lg text-on-surface">
                {value}
              </span>
              <span className="text-xs text-on-surface-variant">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
