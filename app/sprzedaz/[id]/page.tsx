
import { notFound } from "next/navigation";
import { getMachineById } from "@/lib/machines";
import MachineGallery from "@/components/sprzedaz/machine-gallery";
import Link from "next/link";

type MachinePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MachinePage({
  params,
}: MachinePageProps) {
  const { id } = await params;
  const machine = getMachineById(id);

  if (!machine) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F3F3F3] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* POWRÓT DO SPRZEDAŻY */}
        <Link
          href="/sprzedaz"
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#666666] transition hover:text-[#E31B1B]"
        >
          <span className="text-lg">←</span>
          Wróć do sprzedaży
        </Link>

        {/* GŁÓWNA OFERTA */}
        <section className="overflow-hidden border border-[#DADADA] bg-white shadow-lg">

          {/* CZERWONY AKCENT */}
          <div className="h-2 w-full bg-[#E31B1B]" />

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">

            {/* GALERIA */}
            <div className="min-w-0">
              <div className="mb-4 border-b border-[#DADADA] pb-3">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#A10F24]">
                  Oferta sprzedaży
                </p>
              </div>

              <MachineGallery
                images={machine.images}
                name={machine.name}
              />
            </div>

            {/* INFORMACJE O MASZYNIE */}
            <div className="flex flex-col">

              <div className="mb-6">
                <h1 className="text-2xl font-black uppercase leading-tight tracking-wide text-[#252525] sm:text-3xl lg:text-4xl">
                  {machine.name}
                </h1>

                <div className="mt-5 h-1 w-20 bg-[#E31B1B]" />
              </div>

              
{/* CENA */}
<div className="mb-5 border-l-4 border-[#E31B1B] bg-[#F3F3F3] px-5 py-5">
  <p className="mb-1 text-xs font-bold uppercase tracking-[0.15em] text-[#666666]">
    Cena
  </p>

  <p className="text-3xl font-black tabular-nums text-[#171717] sm:text-4xl">
    {machine.price.toLocaleString("pl-PL")}
    <span className="ml-2 text-lg font-bold text-[#666666]">
      zł netto
    </span>
  </p>
</div>

{/* POBIERANIE OFERTY PDF */}
<Link
  href={`/sprzedaz/${machine.id}/pdf`}
  className="group mb-8 flex w-full items-center justify-between border-2 border-[#252525] bg-white px-5 py-4 text-[#252525] transition duration-200 hover:border-[#E31B1B] hover:bg-[#252525] hover:text-white"
>
  <span className="flex items-center gap-3">
    <span className="flex h-11 w-11 items-center justify-center bg-[#F3F3F3] text-[#E31B1B] transition group-hover:bg-[#E31B1B] group-hover:text-white">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="23"
        height="23"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M12 18v-6" />
        <path d="m9 15 3 3 3-3" />
      </svg>
    </span>

    <span>
      <span className="block text-sm font-black uppercase tracking-wide">
        Pobierz ofertę PDF
      </span>
      <span className="mt-1 block text-xs text-[#888888] group-hover:text-[#DADADA]">
        Karta techniczna i szczegóły maszyny
      </span>
    </span>
  </span>

  <span className="text-xl transition-transform group-hover:translate-y-1">
    ↓
  </span>
</Link>


              {/* OPIS */}
              <div className="mb-8">
                <h2 className="mb-3 text-sm font-black uppercase tracking-wider text-[#252525]">
                  Opis maszyny
                </h2>

                <div className="mb-4 h-px w-full bg-[#DADADA]" />

                <p className="whitespace-pre-line text-sm leading-7 text-[#555555] sm:text-base">
                  {machine.description}
                </p>
              </div>

              {/* KONTAKT */}
              <div className="mt-auto">
                <Link
                  href="/#kontakt"
                  className="group flex w-full items-center justify-between bg-[#E31B1B] px-6 py-5 text-white transition duration-200 hover:bg-[#A10F24]"
                >
                  <span>
                    <span className="block text-lg font-black uppercase tracking-wide">
                      Zapytaj o maszynę
                    </span>
                    <span className="mt-1 block text-xs text-white/80">
                      Skontaktuj się z PREMO
                    </span>
                  </span>

                  <span className="text-3xl transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                <p className="mt-3 text-right text-[10px] tracking-wide text-[#AAAAAA]">
                  Nr ogłoszenia: {machine.id}
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* PARAMETRY TECHNICZNE */}
        <section className="mt-10 border border-[#DADADA] bg-white shadow-md">

          <div className="border-b-4 border-[#E31B1B] bg-[#252525] px-5 py-5 sm:px-8">
            <h2 className="text-xl font-black uppercase tracking-wide text-white sm:text-2xl">
              Parametry techniczne
            </h2>
            <p className="mt-1 text-sm text-[#DADADA]">
              Dane techniczne oferowanej maszyny
            </p>
          </div>

          <div className="p-5 sm:p-8">
            <div className="grid gap-x-10 md:grid-cols-2">

              {/* PODSTAWOWE PARAMETRY */}
              {Object.entries(machine.parameters).map(
                ([name, value]) => (
                  <div
                    className="flex items-start justify-between gap-4 border-b border-[#E5E5E5] py-4"
                    key={name}
                  >
                    <span className="text-sm text-[#666666]">
                      {name}
                    </span>

                    <strong className="text-right text-sm font-bold text-[#252525]">
                      {value}
                    </strong>
                  </div>
                )
              )}

              {/* DODATKOWE PARAMETRY */}
              {machine.additionalParameters.map(
                (parameter) => (
                  <div
                    className="flex items-start justify-between gap-4 border-b border-[#E5E5E5] py-4"
                    key={`additional-${parameter.name}`}
                  >
                    <span className="text-sm text-[#666666]">
                      {parameter.name}
                    </span>

                    <strong className="text-right text-sm font-bold text-[#252525]">
                      {parameter.value}
                    </strong>
                  </div>
                )
              )}

            </div>
          </div>
        </section>

        {/* DODATKOWE ZALETY */}
        {machine.advantages.length > 0 && (
          <section className="mt-10 border border-[#DADADA] bg-white shadow-md">

            <div className="border-b border-[#DADADA] px-5 py-5 sm:px-8">
              <h2 className="text-xl font-black uppercase tracking-wide text-[#252525]">
                Dodatkowe zalety
              </h2>
              <div className="mt-3 h-1 w-16 bg-[#E31B1B]" />
            </div>

            <div className="p-5 sm:p-8">
              <ul className="grid gap-4 sm:grid-cols-2">
                {machine.advantages.map((advantage) => (
                  <li
                    key={advantage}
                    className="flex items-start gap-3 text-sm leading-6 text-[#555555]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#E31B1B] text-xs font-black text-white">
                      ✓
                    </span>

                    <span>{advantage}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* DOLNE CTA */}
        <section className="mt-10 bg-[#252525] px-6 py-8 text-center sm:px-10">
          <h2 className="text-xl font-black uppercase tracking-wide text-white sm:text-2xl">
            Zainteresowała Cię ta maszyna?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#DADADA]">
            Skontaktuj się z nami, aby uzyskać więcej informacji
            i omówić szczegóły oferty.
          </p>

          <Link
            href="/#kontakt"
            className="mt-6 inline-flex items-center justify-center gap-3 bg-[#E31B1B] px-8 py-4 text-sm font-black uppercase tracking-wider text-white transition hover:bg-[#A10F24]"
          >
            Kontakt z PREMO
            <span className="text-lg">→</span>
          </Link>
        </section>

      </div>
    </main>
  );
}
