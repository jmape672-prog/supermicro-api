import { Product, Quote } from "../models";

// ============================================================
// ALMACENAMIENTO EN MEMORIA (se reinicia al reiniciar el servidor)
// ============================================================

// Productos precargados (seed data)
export const products: Product[] = [
  {
    id: "prod-001",
    name: "SuperServer 1U",
    model: "SYS-1029P-WTR",
    category: "rack",
    priceUSD: 3200,
    specs: {
      cpu: "Intel Xeon Silver 4210R",
      ram: "32GB DDR4 ECC",
      storage: "2x 480GB SSD"
    },
    stock: 10,
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-002",
    name: "SuperServer 2U GPU",
    model: "SYS-2049GP-TR",
    category: "rack",
    priceUSD: 8500,
    specs: {
      cpu: "Intel Xeon Gold 6248R",
      ram: "128GB DDR4 ECC",
      storage: "4x 960GB NVMe SSD"
    },
    stock: 5,
    createdAt: new Date().toISOString()
  },
  {
    id: "prod-003",
    name: "SuperWorkstation Tower",
    model: "SYS-7049GP-TRT",
    category: "tower",
    priceUSD: 5100,
    specs: {
      cpu: "AMD EPYC 7313",
      ram: "64GB DDR4 ECC",
      storage: "1x 2TB NVMe SSD"
    },
    stock: 8,
    createdAt: new Date().toISOString()
  }
];

// Cotizaciones (empieza vacío)
export const quotes: Quote[] = [];
