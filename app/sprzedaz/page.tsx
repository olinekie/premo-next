
import MachineGrid from "@/components/sprzedaz/machine-grid";

export default function SprzedazPage() {
  return (
    <main className="min-h-screen bg-[#F3F3F3]">

      {/* NAGŁÓWEK STRONY */}
      <section className="relative overflow-hidden border-t-4 border-[#E31B1B] bg-[#252525]">

        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-20 lg:py-24">

          <div className="max-w-3xl">

            <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[#E31B1B]">
              PREMO • Maszyny i urządzenia
            </p>

            <h1 className="text-3xl font-black uppercase leading-tight tracking-wide text-white sm:text-4xl lg:text-5xl">
              Sprzedaż maszyn
            </h1>

            <div className="mt-6 h-1 w-24 bg-[#E31B1B]" />

                        <p className="mt-6 max-w-2xl text-sm leading-7 text-[#DADADA] sm:text-base">
              Sprawdź dostępne maszyny i urządzenia.
              Zapoznaj się ze szczegółami ofert i parametrami
              technicznymi poszczególnych modeli.
            </p>

            {/* KATALOG PDF */}
            <a
              href="/sprzedaz/katalog/pdf"
              className="mt-8 inline-flex items-center gap-3 border border-white/30 bg-white px-6 py-4 text-sm font-black uppercase tracking-wide text-[#252525] transition-all duration-300 hover:border-[#E31B1B] hover:bg-[#E31B1B] hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 3.75h7l5 5v11.5a.75.75 0 0 1-.75.75h-10.5a.75.75 0 0 1-.75-.75V4.5a.75.75 0 0 1 .75-.75Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14 3.75v5h5M8.5 14h7M8.5 17h7"
                />
              </svg>

              <span>Pobierz katalog PDF</span>

              <span className="text-[#E31B1B] transition-colors group-hover:text-white">
                →
              </span>
            </a>

          </div>
        </div>

        {/* DEKORACYJNY AKCENT */}
        <div className="absolute bottom-0 right-0 hidden h-2 w-1/3 bg-[#A10F24] lg:block" />

      </section>

      {/* LISTA MASZYN */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">

        <div className="mb-10 flex flex-col gap-3 border-b border-[#DADADA] pb-6 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A10F24]">
              Aktualna oferta
            </p>

            <h2 className="text-2xl font-black uppercase tracking-wide text-[#252525] sm:text-3xl">
              Dostępne maszyny
            </h2>
          </div>

          <p className="text-sm text-[#777777]">
            Wybierz maszynę, aby zobaczyć szczegóły oferty.
          </p>

        </div>

        <MachineGrid />

      </section>

    </main>
  );
}
