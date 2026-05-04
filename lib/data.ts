export type FiltroServicio =
  | "Todos"
  | "Con carpa"
  | "Con wifi"
  | "Con restaurante"
  | "Pet friendly";

export interface Balneario {
  id: string;
  nombre: string;
  ubicacion: string;
  precio: number;
  imagen: string;
  galeria: string[];
  descripcion: string;
  servicios: string[];
  tarifas: {
    nombre: string;
    precio: number;
  }[];
  ofertas: string[];
  tiene_oferta: boolean;
}

export const filtros: FiltroServicio[] = [
  "Todos",
  "Con carpa",
  "Con wifi",
  "Con restaurante",
  "Pet friendly",
];

export const balnearios: Balneario[] = [
  {
    id: "1",
    nombre: "Costa Serena Beach Club",
    ubicacion: "Pinamar, Buenos Aires",
    precio: 48000,
    imagen:
      "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=1200&q=80",
    galeria: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=1200&q=80",
    ],
    descripcion:
      "Balneario premium con acceso directo al mar, espacios lounge y atencion personalizada para familias y grupos.",
    servicios: ["Con carpa", "Con wifi", "Con restaurante", "Pet friendly"],
    tarifas: [
      { nombre: "Dia completo", precio: 48000 },
      { nombre: "Fin de semana", precio: 89000 },
      { nombre: "Semanal", precio: 290000 },
    ],
    ofertas: ["15% OFF en reservas semanales", "2x1 en tragos de atardecer"],
    tiene_oferta: true,
  },
  {
    id: "2",
    nombre: "Arena Sur Resort",
    ubicacion: "Mar del Plata, Buenos Aires",
    precio: 39000,
    imagen:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80",
    galeria: [
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80",
    ],
    descripcion:
      "Ubicado frente al mar con excelente gastronomia y actividades recreativas para toda la familia.",
    servicios: ["Con carpa", "Con restaurante"],
    tarifas: [
      { nombre: "Dia completo", precio: 39000 },
      { nombre: "Fin de semana", precio: 73000 },
      { nombre: "Semanal", precio: 240000 },
    ],
    ofertas: [],
    tiene_oferta: false,
  },
  {
    id: "3",
    nombre: "Brisa Norte Club",
    ubicacion: "Carilo, Buenos Aires",
    precio: 52000,
    imagen:
      "https://images.unsplash.com/photo-1468581264429-2548ef9eb732?auto=format&fit=crop&w=1200&q=80",
    galeria: [
      "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80",
    ],
    descripcion:
      "Ambiente exclusivo entre bosques y playa. Ideal para quienes buscan tranquilidad, confort y servicios premium.",
    servicios: ["Con wifi", "Con restaurante", "Pet friendly"],
    tarifas: [
      { nombre: "Dia completo", precio: 52000 },
      { nombre: "Fin de semana", precio: 96000 },
      { nombre: "Semanal", precio: 310000 },
    ],
    ofertas: ["Upgrade sin costo a sombrilla premium"],
    tiene_oferta: true,
  },
  {
    id: "4",
    nombre: "La Marea Balneario",
    ubicacion: "Villa Gesell, Buenos Aires",
    precio: 33000,
    imagen:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    galeria: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1501117716987-c8e1ecb21056?auto=format&fit=crop&w=1200&q=80",
    ],
    descripcion:
      "Espacio relajado y familiar, con opciones gastronomicas frescas y zonas de juegos para chicos.",
    servicios: ["Con carpa", "Con wifi"],
    tarifas: [
      { nombre: "Dia completo", precio: 33000 },
      { nombre: "Fin de semana", precio: 62000 },
      { nombre: "Semanal", precio: 200000 },
    ],
    ofertas: [],
    tiene_oferta: false,
  },
  {
    id: "5",
    nombre: "Sunset Point Beach",
    ubicacion: "Necochea, Buenos Aires",
    precio: 41000,
    imagen:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    galeria: [
      "https://images.unsplash.com/photo-1454391304352-2bf4678b1a7a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&w=1200&q=80",
    ],
    descripcion:
      "Balneario joven, con foco en experiencias al atardecer, bar de autor y actividades deportivas.",
    servicios: ["Con wifi", "Con restaurante"],
    tarifas: [
      { nombre: "Dia completo", precio: 41000 },
      { nombre: "Fin de semana", precio: 76000 },
      { nombre: "Semanal", precio: 255000 },
    ],
    ofertas: ["Happy hour extendido para reservas online"],
    tiene_oferta: true,
  },
];
