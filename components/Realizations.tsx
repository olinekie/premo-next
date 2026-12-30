
import Image from "next/image";

const advantages = [
  "15+ lat doświadczenia",
  "Setki wyremontowanych obrabiarek",
  "Klienci z całej Polski",
  "Gwarancja na wykonane prace",
];

export default function Realizations() {
  return (
    <section
      id="realizacje"
      className="bg-[#F3F3F3] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* NAGŁÓWEK */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#A10F24]">
            Nasza praca w praktyce
          </p>

          <h2 className="text-4xl font-black uppercase tracking-wide text-[#171717] sm:text-5xl">
            Realizacje
          </h2>

          <div className="mx-auto mt-5 h-1 w-24 bg-[#E31B1B]" />
        </div>

        {/* PORÓWNANIE PRZED / PO */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

          {/* PRZED */}
          <div className="group overflow-hidden border border-[#DADADA] bg-white shadow-lg">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src="/before.jpg"
                alt="Obrabiarka przed remontem"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute left-0 top-0 bg-[#252525] px-7 py-3">
                <span className="text-sm font-black uppercase tracking-[0.2em] text-white">
                  Przed
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-full bg-[#666666]" />
            </div>

            <div className="border-t-2 border-[#252525] px-5 py-4">
              <p className="font-bold uppercase tracking-wide text-[#252525]">
                Stan przed remontem
              </p>
            </div>
          </div>

          {/* PO */}
          <div className="group overflow-hidden border border-[#DADADA] bg-white shadow-lg">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src="/after.jpg"
                alt="Obrabiarka po remoncie"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute left-0 top-0 bg-[#E31B1B] px-7 py-3">
                <span className="text-sm font-black uppercase tracking-[0.2em] text-white">
                  Po
                </span>
              </div>

              <div className="absolute bottom-0 left-0 h-1 w-full bg-[#A10F24]" />
            </div>

            <div className="border-t-2 border-[#A10F24] px-5 py-4">
              <p className="font-bold uppercase tracking-wide text-[#252525]">
                Stan po remoncie
              </p>
            </div>
          </div>

        </div>

        {/* ATUTY FIRMY */}
        <div className="mt-16 grid grid-cols-1 gap-10 bg-[#252525] p-8 shadow-xl md:grid-cols-2 md:p-12">

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#E31B1B]">
              Dlaczego PREMO?
            </p>

            <h3 className="mb-8 text-2xl font-black uppercase text-white sm:text-3xl">
              Doświadczenie, jakość i precyzja
            </h3>

            <div className="space-y-5">
              {advantages.map((advantage) => (
                <div key={advantage} className="flex items-start gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center bg-[#A10F24] text-sm font-black text-white">
                    ✓
                  </span>

                  <p className="text-base font-medium text-[#EEEEEE] sm:text-lg">
                    {advantage}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FACEBOOK */}
          <div className="flex flex-col items-center justify-center border-t border-[#555555] pt-8 text-center md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <p className="mb-4 text-xl font-bold uppercase text-white">
              Zobacz więcej naszych prac
            </p>

            <p className="mb-8 max-w-sm leading-relaxed text-[#CCCCCC]">
              Poznaj kolejne przykłady remontów, regeneracji i obróbki maszyn.
            </p>

            <a
              href="https://www.facebook.com/profile.php?id=61569875885300"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#E31B1B] bg-[#E31B1B] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition duration-200 hover:border-[#A10F24] hover:bg-[#A10F24]"
            >
              Zobacz realizacje
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
