
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="
        relative
        flex
        min-h-[600px]
        items-center
        bg-cover
        bg-center
        py-16
        sm:min-h-[650px]
        lg:min-h-[700px]
      "
      style={{
        backgroundImage: "url('/hero.jpg')",
      }}
    >
      {/* Przyciemnienie zdjęcia */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/90 via-[#252525]/65 to-[#171717]/25" />

      {/* Zawartość */}
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="
            max-w-2xl
            border-l-[6px]
            border-[#E31B1B]
            bg-[#F3F3F3]/40
            p-6
            shadow-2xl
            backdrop-blur-sm
            sm:p-10
            lg:p-12
          "
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#A10F24]">
            PREMO • Obróbka metalu
          </p>

          <h1 className="mb-6 text-4xl font-black uppercase leading-tight text-[#171717] sm:text-5xl lg:text-6xl">
            Remonty Kapitalne Obrabiarek
          </h1>

          <div className="mb-6 h-1 w-20 bg-[#E31B1B]" />

          <p className="text-base leading-relaxed text-[#444444] sm:text-lg">
            Jesteśmy ekspertami w dziedzinie obróbki metalu
            i serwisowania maszyn. Oferujemy profesjonalne
            usługi tokarskie, frezarskie, szlifowanie,
            dłutowanie oraz produkcję kół zębatych.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/#oferta"
              className="
                inline-flex
                items-center
                justify-center
                border
                border-[#E31B1B]
                bg-[#E31B1B]
                px-7
                py-3
                font-bold
                uppercase
                text-white
                transition-colors
                hover:border-[#A10F24]
                hover:bg-[#A10F24]
              "
            >
              Usługi
            </Link>

            <Link
              href="/sprzedaz"
              className="
                inline-flex
                items-center
                justify-center
                border
                border-[#650D1B]
                bg-[#650D1B]
                px-7
                py-3
                font-bold
                uppercase
                text-white
                transition-colors
                hover:border-[#252525]
                hover:bg-[#252525]
              "
            >
              Sprzedaż
            </Link>

            <Link
              href="/#kontakt"
              className="
                inline-flex
                items-center
                justify-center
                border
                border-[#252525]
                bg-transparent
                px-7
                py-3
                font-bold
                uppercase
                text-[#252525]
                transition-colors
                hover:bg-[#252525]
                hover:text-white
              "
            >
              Kontakt
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
