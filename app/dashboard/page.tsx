import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-semibold tracking-tight text-slate-950">
          Dashboard de propietario
        </h1>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="text-sm font-semibold text-slate-900">Sidebar</h2>
            <Separator className="my-3" />
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="rounded-lg bg-slate-100 px-3 py-2">Perfil</li>
              <li className="rounded-lg px-3 py-2 hover:bg-slate-100">Tarifas</li>
              <li className="rounded-lg px-3 py-2 hover:bg-slate-100">Ofertas</li>
            </ul>
          </aside>

          <section>
            <Tabs defaultValue="perfil">
              <TabsList className="mb-4">
                <TabsTrigger value="perfil">Perfil</TabsTrigger>
                <TabsTrigger value="tarifas">Tarifas</TabsTrigger>
                <TabsTrigger value="ofertas">Ofertas</TabsTrigger>
              </TabsList>

              <TabsContent value="perfil">
                <Card>
                  <CardHeader>
                    <CardTitle>Perfil del balneario</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600">
                    Edita datos generales, descripcion, contactos y horarios.
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tarifas">
                <Card>
                  <CardHeader>
                    <CardTitle>Tarifas</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600">
                    Administra precios por dia, fin de semana y paquetes.
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ofertas">
                <Card>
                  <CardHeader>
                    <CardTitle>Ofertas</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600">
                    Configura descuentos, promociones y beneficios temporales.
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </section>
        </div>
      </main>
    </div>
  );
}
