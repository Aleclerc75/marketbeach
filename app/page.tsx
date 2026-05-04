"use client";

import { Header } from "@/components/Header";
import { HeroSearch } from "@/components/HeroSearch";
import { Filtros } from "@/components/Filtros";
import { GridBalnearios } from "@/components/GridBalnearios";
import { balnearios, FiltroServicio } from "@/lib/data";
import { useMemo, useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [filtroActivo, setFiltroActivo] = useState<FiltroServicio>("Todos");

  const balneariosFiltrados = useMemo(() => {
    const termino = query.trim().toLowerCase();

    return balnearios.filter((balneario) => {
      const cumpleBusqueda =
        termino.length === 0 ||
        balneario.nombre.toLowerCase().includes(termino) ||
        balneario.ubicacion.toLowerCase().includes(termino) ||
        balneario.servicios.some((servicio) =>
          servicio.toLowerCase().includes(termino),
        );

      const cumpleFiltro =
        filtroActivo === "Todos" || balneario.servicios.includes(filtroActivo);

      return cumpleBusqueda && cumpleFiltro;
    });
  }, [filtroActivo, query]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 pb-14 pt-6 sm:px-6 lg:px-8">
        <HeroSearch
          query={query}
          onQueryChange={setQuery}
          totalResultados={balneariosFiltrados.length}
        />
        <Filtros filtroActivo={filtroActivo} onFiltroChange={setFiltroActivo} />
        <GridBalnearios balnearios={balneariosFiltrados} />
      </main>
    </div>
  );
}
