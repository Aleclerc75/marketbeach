import { Header } from "@/components/Header";
import { TablaComparacion } from "@/components/TablaComparacion";
import { balnearios } from "@/lib/data";

export default function CompararPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <section className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
            Comparador de balnearios
          </h1>
          <p className="mt-2 text-slate-600">
            Compara precios, servicios y ubicacion para elegir la mejor opcion.
          </p>
        </section>

        <TablaComparacion balnearios={balnearios} />
      </main>
    </div>
  );
}
