
export default function Testimonials() {
  const opinions = [
    {
      rating: 5,
      text: "Firma skupiająca fachowy zespół specjalistów z dziedziny obróbki metali profesjonalne podejście do klienta, remonty kapitalne obrabiarek oraz sprzedaż maszyn do obróbki metali polecam",
      author: "Mariusz Duda",
      date: "3 lata temu",
    },
    {
      rating: 5,
      text: "Profesjonalna pomoc. Fachowcy w każdym calu",
      author: "Jarosław Pióro",
      date: "rok temu",
    },
    {
      rating: 5,
      text: "Bardzo miły właściciel zna się na robocie, korzystałem z usługi naprawy suportu jestem zadowolony robota zrobiona bardzo precyzyjnie z dbałością o szczegóły wszystko pasowało bez problemu. Serdecznie polecam",
      author: "Janek Nysztor",
      date: "3 lata temu",
    },
  ];

  return (
    <section
      id="opinie"
      className="bg-[#E8E8E8] px-5 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* NAGŁÓWEK */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#A10F24]">
            Zaufanie naszych klientów
          </p>

          <h2 className="text-4xl font-black uppercase tracking-wide text-[#171717] sm:text-5xl">
            Opinie klientów
          </h2>

          <div className="mx-auto mt-5 h-1 w-24 bg-[#E31B1B]" />
        </div>

        {/* KARTY OPINII */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {opinions.map((opinion) => (
            <article
              key={opinion.author}
              className="group relative flex flex-col border border-[#DADADA] border-t-4 border-t-[#A10F24] bg-white p-7 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-8"
            >
              {/* GWIAZDKI */}
              <div
                className="mb-6 text-2xl tracking-[0.15em] text-[#E31B1B]"
                aria-label={`Ocena: ${opinion.rating} na 5`}
              >
                {"★".repeat(opinion.rating)}
              </div>

              {/* CYTAT */}
              <span className="mb-2 text-5xl font-black leading-none text-[#A10F24]">
                „
              </span>

              <p className="mb-8 flex-1 text-base leading-relaxed text-[#444444]">
                {opinion.text}
              </p>

              {/* AUTOR */}
              <div className="border-t border-[#DADADA] pt-5">
                <p className="font-bold uppercase tracking-wide text-[#252525]">
                  {opinion.author}
                </p>

                <p className="mt-1 text-sm text-[#777777]">
                  {opinion.date}
                </p>
              </div>

              {/* DEKORACYJNY AKCENT */}
              <div className="absolute bottom-0 right-0 h-1 w-16 bg-[#E31B1B] transition-all duration-300 group-hover:w-full" />
            </article>
          ))}
        </div>

        {/* GOOGLE */}
        <div className="mt-14 text-center">
          <p className="mb-6 text-lg font-medium text-[#444444]">
            Sprawdź, co jeszcze mówią o nas nasi klienci.
          </p>

          <a
            href="https://maps.app.goo.gl/kjZF5Xfe4ooFp7oM6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-[#E31B1B] bg-[#E31B1B] px-9 py-4 text-sm font-bold uppercase tracking-wider text-white transition duration-200 hover:border-[#A10F24] hover:bg-[#A10F24]"
          >
            Zobacz wszystkie opinie
          </a>
        </div>

      </div>
    </section>
  );
}
