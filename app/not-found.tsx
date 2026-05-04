import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <h1 className="text-4xl font-semibold text-slate-900">Pagina no encontrada</h1>
      <p className="mt-3 text-slate-600">
        El recurso que buscas no existe o fue removido.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
