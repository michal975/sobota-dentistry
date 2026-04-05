import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <span className="material-symbols-outlined text-6xl text-primary/40 block mb-6">
          search_off
        </span>
        <h1 className="font-headline text-3xl text-on-surface mb-3">
          Nie znaleziono zabiegu
        </h1>
        <p className="text-on-surface-variant mb-8 text-sm leading-relaxed">
          Strona, której szukasz, nie istnieje lub adres jest nieprawidłowy.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-3 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined text-base leading-none">
            home
          </span>
          Wróć do strony głównej
        </Link>
      </div>
    </main>
  );
}
