import Link from "next/link";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto flex w-full max-w-7xl justify-center px-4 pb-14 pt-10 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Ingreso a BeachMarket</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="tu@email.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="********" />
              </div>
              <Button className="w-full" type="button">
                Login
              </Button>
            </form>

            <p className="mt-4 text-center text-sm text-slate-500">
              Esta vista es solo UI. La integracion con backend se conecta luego.
            </p>

            <div className="mt-5 text-center">
              <Link href="/dashboard" className="text-sm text-sky-700 hover:underline">
                Ir al dashboard demo
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
