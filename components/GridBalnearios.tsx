import { CardBalneario } from "@/components/CardBalneario";
import { Balneario } from "@/lib/data";

interface GridBalneariosProps {
  balnearios: Balneario[];
}

export function GridBalnearios({ balnearios }: GridBalneariosProps) {
  if (!balnearios.length) {
    return (
      <section className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
        No encontramos balnearios para esta busqueda.
      </section>
    );
  }

  return (
    <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {balnearios.map((balneario) => (
        <CardBalneario key={balneario.id} balneario={balneario} />
      ))}
    </section>
  );
}
