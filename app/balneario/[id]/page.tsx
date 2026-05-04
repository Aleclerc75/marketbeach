import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getBalnearioById } from "@/lib/api";

interface BalnearioDetallePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function BalnearioDetallePage({
  params,
}: BalnearioDetallePageProps) {
  const { id } = await params;
  const balneario = await getBalnearioById(id);

  if (!balneario) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 transition hover:bg-white"
        >
          Volver a explorar
        </Link>

        <section className="mt-5">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
              {balneario.nombre}
            </h1>
            {balneario.tiene_oferta ? (
              <Badge className="bg-rose-500 text-white hover:bg-rose-500">
                Oferta activa
              </Badge>
            ) : null}
          </div>
          <p className="text-slate-600">{balneario.ubicacion}</p>
        </section>

        <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {balneario.galeria.map((imagen, index) => (
            <div
              key={imagen}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={imagen}
                alt={`${balneario.nombre} imagen ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </section>

        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Descripcion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-sm text-slate-700">
              <p>{balneario.descripcion}</p>
              <div>
                <h2 className="mb-2 text-base font-semibold text-slate-900">
                  Servicios
                </h2>
                <div className="flex flex-wrap gap-2">
                  {balneario.servicios.map((servicio) => (
                    <Badge key={servicio} variant="secondary">
                      {servicio}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tarifas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {balneario.tarifas.map((tarifa) => (
                <div key={tarifa.nombre} className="flex justify-between">
                  <span className="text-slate-600">{tarifa.nombre}</span>
                  <span className="font-semibold text-slate-900">
                    ${tarifa.precio.toLocaleString("es-AR")}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Ofertas</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-700">
              {balneario.ofertas.length ? (
                <ul className="space-y-2">
                  {balneario.ofertas.map((oferta) => (
                    <li key={oferta} className="rounded-lg bg-emerald-50 p-3">
                      {oferta}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Este balneario no tiene ofertas activas por el momento.</p>
              )}
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
