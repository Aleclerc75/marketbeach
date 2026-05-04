import Image from "next/image";
import Link from "next/link";
import { Balneario } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface CardBalnearioProps {
  balneario: Balneario;
}

export function CardBalneario({ balneario }: CardBalnearioProps) {
  return (
    <Link href={`/balneario/${balneario.id}`} className="group block">
      <Card className="overflow-hidden border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={balneario.imagen}
            alt={balneario.nombre}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          />
          {balneario.tiene_oferta ? (
            <Badge className="absolute left-3 top-3 bg-rose-500 text-white hover:bg-rose-500">
              Oferta
            </Badge>
          ) : null}
        </div>
        <CardContent className="space-y-1 p-4">
          <h3 className="line-clamp-1 text-lg font-semibold text-slate-900">
            {balneario.nombre}
          </h3>
          <p className="line-clamp-1 text-sm text-slate-500">
            {balneario.ubicacion}
          </p>
          <p className="pt-2 text-sm text-slate-900">
            Desde{" "}
            <span className="font-semibold">
              ${balneario.precio.toLocaleString("es-AR")}
            </span>{" "}
            / dia
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
