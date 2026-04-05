import type { Metadata } from "next";
import { Noto_Serif, Manrope } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin", "latin-ext"],
  variable: "--font-noto",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Przewodnik Pozabiegowy | Sobota House of Dentistry",
  description:
    "Twój osobisty przewodnik po rekonwalescencji. Kompleksowe zalecenia pozabiegowe od Sobota House of Dentistry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${notoSerif.variable} ${manrope.variable} bg-surface text-on-surface font-body selection:bg-secondary selection:text-on-secondary`}
      >
        {/* ─── Navigation ─── */}
        <nav className="fixed top-0 w-full z-50 bg-[#27354d]/60 backdrop-blur-xl shadow-[0_20px_40px_rgba(4,19,42,0.08)]">
          <div className="flex justify-between items-center px-6 md:px-8 h-20 max-w-7xl mx-auto">
            <a
              href="/"
              className="font-headline text-lg md:text-xl font-medium text-primary hover:text-on-background transition-colors"
            >
              Sobota House of Dentistry
            </a>
            <div className="hidden md:flex items-center gap-6 text-sm text-on-surface-variant">
              <a
                href="/#kategorie"
                className="hover:text-primary transition-colors"
              >
                Zabiegi
              </a>
              <a
                href="tel:+48601787004"
                className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-lg transition-colors"
              >
                <span className="material-symbols-outlined text-base leading-none">
                  phone
                </span>
                601 787 004
              </a>
            </div>
          </div>
        </nav>

        {children}

        {/* ─── Footer ─── */}
        <footer className="bg-[#000e25] w-full py-12 px-6 md:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <div className="font-headline text-secondary text-xl md:text-2xl mb-2">
                Sobota House of Dentistry
              </div>
              <p className="text-on-surface-variant text-sm">
                ul. Iwaszkiewicza 3, 60-461 Poznań
              </p>
            </div>
            <div className="flex flex-col gap-2 text-sm text-on-surface-variant">
              <a
                href="tel:+48601787004"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-base leading-none">
                  phone
                </span>
                601 787 004
              </a>
              <p className="text-xs text-on-surface-variant/60 mt-4">
                © {new Date().getFullYear()} Sobota House of Dentistry.
                <br />
                Wszelkie prawa zastrzeżone.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
