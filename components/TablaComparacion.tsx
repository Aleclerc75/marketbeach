import { Balneario } from "@/lib/data";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TablaComparacionProps {
  balnearios: Balneario[];
}

export function TablaComparacion({ balnearios }: TablaComparacionProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Balneario</TableHead>
            <TableHead>Precio desde</TableHead>
            <TableHead>Servicios</TableHead>
            <TableHead>Ubicacion</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {balnearios.map((balneario) => (
            <TableRow key={balneario.id}>
              <TableCell className="font-medium">{balneario.nombre}</TableCell>
              <TableCell>${balneario.precio.toLocaleString("es-AR")}</TableCell>
              <TableCell>{balneario.servicios.join(" - ")}</TableCell>
              <TableCell>{balneario.ubicacion}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
