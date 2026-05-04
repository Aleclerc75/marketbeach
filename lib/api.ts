import { Balneario, balnearios } from "@/lib/data";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "https://api.controlbeach.local";

export async function getBalnearios(): Promise<Balneario[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/balnearios`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("No se pudo obtener la lista de balnearios");
    }

    return (await response.json()) as Balneario[];
  } catch {
    return balnearios;
  }
}

export async function getBalnearioById(id: string): Promise<Balneario | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/balnearios/${id}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("No se pudo obtener el balneario");
    }

    return (await response.json()) as Balneario;
  } catch {
    return balnearios.find((balneario) => balneario.id === id) ?? null;
  }
}
