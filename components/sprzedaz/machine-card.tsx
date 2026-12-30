
import Image from "next/image";
import Link from "next/link";
import { Machine } from "@/data/machines";

type MachineCardProps = {
  machine: Machine;
};

export default function MachineCard({ machine }: MachineCardProps) {
  return (
    <Link
      href={`/sprzedaz/${machine.id}`}
      className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E31B1B]"
    >
      <article className="flex h-full flex-col overflow-hidden border border-[#DADADA] bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#A10F24] hover:shadow-xl">

        {/* ZDJĘCIE */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E8E8]">
          <Image
            src={machine.image}
            alt={machine.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute left-0 top-0 h-1 w-full bg-[#E31B1B]" />
        </div>

        {/* INFORMACJE */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">

          <h2 className="mb-3 text-xl font-black uppercase tracking-wide text-[#252525] transition group-hover:text-[#A10F24]">
            {machine.name}
          </h2>

          <div className="mb-5 h-px w-full bg-[#DADADA]" />

          <p className="mb-6 text-2xl font-black tabular-nums text-[#171717]">
            {machine.price.toLocaleString("pl-PL")} zł
            <span className="ml-2 text-xs font-semibold uppercase tracking-wide text-[#777777]">
              netto
            </span>
          </p>

          <div className="mt-auto flex items-center justify-between border-t border-[#DADADA] pt-4">
            <span className="text-sm font-bold uppercase tracking-wide text-[#A10F24] transition group-hover:text-[#E31B1B]">
              Zobacz szczegóły
            </span>

            <span className="flex h-9 w-9 items-center justify-center bg-[#E31B1B] text-lg font-bold text-white transition group-hover:bg-[#A10F24]">
              →
            </span>
          </div>

          {/* ID OGŁOSZENIA – MNIEJ EKSPONOWANE */}
          <p className="mt-4 text-right text-[10px] tracking-wide text-[#999999]">
            Nr ogłoszenia: {machine.id}
          </p>

        </div>
      </article>
    </Link>
  );
}
