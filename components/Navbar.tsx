
import Image from "next/image";
import Link from "next/link";

const menu = [
  { label: "Oferta", href: "/#oferta" },
  { label: "Realizacje", href: "/#realizacje" },
  { label: "Opinie", href: "/#opinie" },
  { label: "Kontakt", href: "/#kontakt", highlight: true },
];

function MenuLinks({ mobile = false }: { mobile?: boolean }) {
  return (
    <ul className={mobile ? "flex flex-col gap-1" : "flex items-center gap-1 lg:gap-2"}>
      {menu.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            className={
              item.highlight
                ? mobile
                  ? "flex items-center justify-between rounded-md bg-[#E31B1B] px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-[#A10F24]"
                  : "ml-2 inline-flex items-center gap-2 rounded-md bg-[#E31B1B] px-5 py-3 text-xs font-black uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A10F24] hover:shadow-md"
                : mobile
                  ? "block rounded-md px-5 py-3.5 text-sm font-bold uppercase tracking-wide text-[#252525] transition-all duration-200 hover:bg-[#F3F3F3] hover:text-[#B91515]"
                  : "relative block rounded-md px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#252525] transition-colors duration-200 hover:bg-white hover:text-[#B91515] after:absolute after:bottom-1.5 after:left-4 after:h-[2px] after:w-0 after:bg-[#E31B1B] after:transition-all after:duration-300 hover:after:w-[calc(100%-2rem)]"
            }
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#DADADA] bg-[#F3F3F3]/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">

        {/* LOGO */}
        <Link
          href="/"
          className="group shrink-0"
          aria-label="PREMO - strona główna"
        >
          <Image
            src="/logo.png"
            alt="PREMO"
            width={150}
            height={50}
            priority
            className="h-auto w-[120px] transition-opacity duration-300 group-hover:opacity-80 sm:w-[150px]"
          />
        </Link>

        {/* SEPARATOR */}
        <div className="hidden h-8 w-px bg-[#DADADA] lg:block" />

        {/* MENU DESKTOPOWE */}
        <nav className="hidden md:block" aria-label="Menu główne">
          <MenuLinks />
        </nav>

        {/* MENU MOBILNE */}
        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-3 rounded-md border border-[#CCCCCC] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#252525] transition-colors duration-200 hover:border-[#E31B1B] hover:bg-white [&::-webkit-details-marker]:hidden">
            Menu

            <span className="text-[#E31B1B] transition-transform duration-300 group-open:rotate-180">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </span>
          </summary>

          <nav
            className="absolute right-0 top-full mt-4 w-64 rounded-lg border border-[#DADADA] bg-white p-3 shadow-xl"
            aria-label="Menu mobilne"
          >
            <MenuLinks mobile />
          </nav>
        </details>

      </div>

      {/* DOLNY AKCENT */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#650D1B] via-[#E31B1B] to-transparent" />
    </header>
  );
}
