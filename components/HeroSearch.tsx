"use client";

import { Input } from "@/components/ui/input";

interface HeroSearchProps {
  query: string;
  onQueryChange: (value: string) => void;
  totalResultados: number;
}

export function HeroSearch({
  query,
  onQueryChange,
  totalResultados,
}: HeroSearchProps) {

  return (
    <section className="rounded-3xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-400 px-6 py-14 text-white sm:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          Tu balneario ideal esta en BeachMarket
        </h1>
        <p className="mt-4 text-sm text-white/90 sm:text-base">
          Explora, compara y reserva espacios premium frente al mar.
        </p>

        <div className="mx-auto mt-8 max-w-xl">
          <Input
            type="text"
            placeholder="Buscar por nombre, ubicacion o servicio..."
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="h-12 rounded-full border-0 bg-white px-5 text-slate-900 placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-white"
          />
        </div>

        <p className="mt-3 text-sm font-medium text-white/90">
          {totalResultados} balnearios disponibles para tu busqueda
        </p>
      </div>
    </section>
  );
}
