"use client";

import { filtros, FiltroServicio } from "@/lib/data";
import { cn } from "@/lib/utils";

interface FiltrosProps {
  filtroActivo: FiltroServicio;
  onFiltroChange: (filtro: FiltroServicio) => void;
}

export function Filtros({ filtroActivo, onFiltroChange }: FiltrosProps) {
  return (
    <section className="mt-8">
      <div className="flex gap-3 overflow-x-auto pb-3">
        {filtros.map((filtro) => (
          <button
            key={filtro}
            type="button"
            onClick={() => onFiltroChange(filtro)}
            className={cn(
              "whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition",
              filtroActivo === filtro
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900",
            )}
          >
            {filtro}
          </button>
        ))}
      </div>
    </section>
  );
}
