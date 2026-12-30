
import Image from "next/image";
import Link from "next/link";

const services = [
  "Toczenie",
  "Frezowanie",
  "Szlifowanie",
  "Dłutowanie",
  "Produkcja kół zębatych",
  "Remonty kapitalne obrabiarek",
  "Sprzedaż maszyn używanych",
];

const photos = [
  {
    src: "/gitara.jpg",
    alt: "Gitara tokarki",
    label: "Elementy obrabiarek",
  },
  {
    src: "/loze.jpg",
    alt: "Łoże tokarki",
    label: "Regeneracja łoża",
  },
  {
    src: "/toczenie.jpg",
    alt: "Toczenie wałka",
    label: "Precyzyjna obróbka",
  },
];

export default function Offer() {
  return (
    <section
      id="oferta"
      className="bg-[#252525] px-5 py-20 text-white sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* NAGŁÓWEK */}
        <div className="mb-14">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#E31B1B]">
            Co możemy dla Ciebie zrobić?
          </p>

          <h2 className="text-4xl font-black uppercase tracking-wide sm:text-5xl">
            Nasza <span className="text-[#E31B1B]">oferta</span>
          </h2>

          <div className="mt-5 h-1 w-24 bg-[#A10F24]" />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[320px_1fr] xl:gap-16">

          {/* LISTA USŁUG */}
          <div>
            <h3 className="mb-6 border-b border-[#666666] pb-3 text-xl font-bold uppercase tracking-wide">
              Zakres działalności
            </h3>

            <ul className="space-y-2">
              {services.map((service, index) => (
                <li
                  key={service}
                  className="group flex items-start gap-4 border border-[#444444] bg-[#1D1D1D] px-4 py-4 transition duration-200 hover:border-[#E31B1B] hover:bg-[#303030]"
                >
                  <span className="mt-0.5 font-bold tabular-nums text-[#E31B1B]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="font-medium text-[#EEEEEE] transition group-hover:text-white">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* ZDJĘCIA */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {photos.map((photo) => (
              <div
                key={photo.src}
                className="group overflow-hidden border border-[#555555] bg-[#171717] shadow-xl transition duration-300 hover:-translate-y-2 hover:border-[#E31B1B]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="border-t-2 border-[#A10F24] px-4 py-4">
                  <p className="text-sm font-bold uppercase tracking-wide text-[#EEEEEE]">
                    {photo.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PRZYCISKI */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          <Link
            href="/#kontakt"
            className="border border-[#E31B1B] bg-[#E31B1B] px-9 py-4 text-center text-sm font-bold uppercase tracking-wider text-white transition duration-200 hover:border-[#A10F24] hover:bg-[#A10F24]"
          >
            Usługi i zapytania
          </Link>

          <Link
            href="/sprzedaz"
            className="border border-white bg-transparent px-9 py-4 text-center text-sm font-bold uppercase tracking-wider text-white transition duration-200 hover:border-[#E31B1B] hover:bg-[#E31B1B]"
          >
            Sprzedaż maszyn
          </Link>
        </div>

      </div>
    </section>
  );
}
