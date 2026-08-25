import "dotenv/config";
import mongoose from "mongoose";

import Category from "../models/Category";
import Product from "../models/Product";
import { connectDB } from "./config";

const categories = [
  {
    name: "Calzado",
    slug: "calzado",
    description: "Productos de calzado inteligente",
  },
  {
    name: "Visión",
    slug: "vision",
    description: "Dispositivos de visión inteligente",
  },
  {
    name: "Fitness",
    slug: "fitness",
    description: "Tecnología para actividad física",
  },
  {
    name: "Accesorios",
    slug: "accesorios",
    description: "Accesorios tecnológicos",
  },
  {
    name: "Entretenimiento",
    slug: "entretenimiento",
    description: "Tecnología para entretenimiento",
  },
  {
    name: "Vestimenta",
    slug: "vestimenta",
    description: "Indumentaria tecnológica",
  },
  {
    name: "Salud",
    slug: "salud",
    description: "Dispositivos para salud y bienestar",
  },
];

const products = [
  [
    1,
    "Smart Sneakers",
    "calzado",
    0.2,
    "/assets/img/sneakers.png",
    "Zapatillas con sensores de presión biométrica y conectividad Bluetooth 5.0.",
    "card-grad-1",
  ],
  [
    2,
    "Oculus VR",
    "vision",
    0.55,
    "/assets/img/oculus.png",
    "Visor de realidad virtual inmersivo con tracking 6DOF y pantalla 4K.",
    "card-grad-2",
  ],
  [
    3,
    "Smart Glass",
    "vision",
    0.66,
    "/assets/img/glass.png",
    "Lentes inteligentes con HUD integrado, cámara 4K y asistente de IA.",
    "card-grad-3",
  ],
  [
    4,
    "Smart Foot",
    "fitness",
    0.4,
    "/assets/img/foot.png",
    "Kit de sensores podológicos con análisis de marcha y postura en tiempo real.",
    "card-grad-4",
  ],
  [
    5,
    "Neural Band",
    "fitness",
    0.35,
    "/assets/img/band.png",
    "Banda de monitoreo cerebral y biométrico con análisis de estrés cognitivo.",
    "card-grad-5",
  ],
  [
    6,
    "HoloWatch",
    "accesorios",
    0.8,
    "/assets/img/watch.png",
    "Reloj con proyección holográfica, asistente IA integrado y pagos NFC.",
    "card-grad-6",
  ],
  [
    7,
    "Smart Ring",
    "accesorios",
    0.15,
    "/assets/img/ring.jpg",
    "Anillo inteligente de titanio con medición de sueño, recuperación y pagos biométricos.",
    "card-grad-1",
  ],
  [
    8,
    "Aura Patch",
    "fitness",
    0.05,
    "/assets/img/Patch.jpg",
    "Parche dérmico diseñado para el análisis continuo de sudor, glucosa e hidratación.",
    "card-grad-2",
  ],
  [
    9,
    "Cyber Boots",
    "calzado",
    0.85,
    "/assets/img/Boots.png",
    "Botas tácticas con ajuste magnético automático, amortiguación adaptativa y control térmico.",
    "card-grad-3",
  ],
  [
    10,
    "Memory Pod",
    "entretenimiento",
    0.48,
    "/assets/img/memory-pod.png",
    "Dispositivo de grabación y reproducción de experiencias sensoriales para almacenar y revivir recuerdos en HD.",
    "card-grad-4",
  ],
  [
    11,
    "Aero Jacket",
    "vestimenta",
    0.38,
    "/assets/img/aero-jacket.png",
    "Chaqueta con microventilación inteligente, regulación de peso mediante levitación magnética y superficie autorreparable.",
    "card-grad-5",
  ],
  [
    12,
    "BioGlove",
    "fitness",
    0.22,
    "/assets/img/bioglove.png",
    "Guante háptico con microestimulación muscular para entrenamiento de resistencia virtual y rehabilitación táctil.",
    "card-grad-6",
  ],
  [
    13,
    "SynthLenses",
    "vision",
    0.3,
    "/assets/img/synthlenses.png",
    "Lentes de contacto biónicas con visión nocturna, zoom óptico 10x y filtro de contaminación lumínica en tiempo real.",
    "card-grad-1",
  ],
  [
    14,
    "Quantum Earbuds",
    "accesorios",
    0.28,
    "/assets/img/quantum-earbuds.png",
    "Auriculares intrauditivos con cancelación de ruido por campo de fase y traducción simultánea en 120 idiomas sin latencia.",
    "card-grad-2",
  ],
  [
    15,
    "Pulse Belt",
    "fitness",
    0.2,
    "/assets/img/pulse-belt.png",
    "Cinturón de balance metabólico que estimula la quema de grasa localizada mediante pulsos electromagnéticos de baja frecuencia.",
    "card-grad-3",
  ],
  [
    16,
    "NeuroMask",
    "salud",
    0.26,
    "/assets/img/neuromask.png",
    "Máscara de sueño profundo con inducción de ondas delta, aromaterapia sintetizada y control de sueños lúcidos.",
    "card-grad-4",
  ],
  [
    17,
    "CyberPack",
    "accesorios",
    0.42,
    "/assets/img/cyberpack.png",
    "Mochila antigravedad con batería de estado sólido integrada, celda solar retráctil y bloqueo biométrico por ADN.",
    "card-grad-5",
  ],
  [
    18,
    "Plasma Visor",
    "vision",
    0.5,
    "/assets/img/plasma-visor.png",
    "Visor panorámico ultraligero diseñado para vehículos autónomos, con mapas holo-3D y detección de amenazas en la vía.",
    "card-grad-6",
  ],
  [
    19,
    "ExoStrides",
    "calzado",
    0.6,
    "/assets/img/exostrides.png",
    "Botines exoesqueleto de fibra de carbono que multiplican la fuerza de salto y absorben el 95% del impacto al correr.",
    "card-grad-1",
  ],
  [
    20,
    "BioSleeve",
    "salud",
    0.19,
    "/assets/img/biosleeve.png",
    "Manga interactiva de compresión con administración microdosificada de suplementos y monitor de fatiga vascular.",
    "card-grad-2",
  ],
] as const;

const seedCatalog = async () => {
  await connectDB();

  const categoryMap = new Map<string, mongoose.Types.ObjectId>();
  for (const category of categories) {
    const savedCategory = await Category.findOneAndUpdate(
      { slug: category.slug },
      { $set: category },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    categoryMap.set(category.slug, savedCategory._id);
  }

  const operations = products.map(
    ([id, name, category, price, image, description, gradient]) => ({
      updateOne: {
        filter: { id },
        update: {
          $set: {
            id,
            name,
            category: categoryMap.get(category),
            price,
            currency: "eTH",
            image,
            description,
            stock: 10,
            featured: false,
            gradient,
          },
        },
        upsert: true,
      },
    }),
  );

  const result = await Product.bulkWrite(operations);
  console.log(
    `Catálogo sincronizado: ${result.upsertedCount} creados, ${result.modifiedCount} actualizados.`,
  );
};

seedCatalog()
  .catch((error) => {
    console.error("Error al sincronizar el catálogo:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
