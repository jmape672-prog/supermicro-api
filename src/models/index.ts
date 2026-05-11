// ========================
// MODELO: Producto (Servidor Supermicro)
// ========================
export interface Product {
  id: string;
  name: string;
  model: string;
  category: "rack" | "tower" | "blade" | "storage";
  priceUSD: number;
  specs: {
    cpu: string;
    ram: string;
    storage: string;
  };
  stock: number;
  createdAt: string;
}

// DTO para crear un producto (sin id ni createdAt, los genera el servidor)
export interface CreateProductDTO {
  name: string;
  model: string;
  category: "rack" | "tower" | "blade" | "storage";
  priceUSD: number;
  specs: {
    cpu: string;
    ram: string;
    storage: string;
  };
  stock: number;
}

// ========================
// MODELO: Cotización
// ========================
export interface QuoteItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPriceUSD: number;
  subtotalUSD: number;
}

export interface Quote {
  id: string;
  clientName: string;
  clientEmail: string;
  clientCompany: string;
  items: QuoteItem[];
  totalUSD: number;
  status: "pending" | "approved" | "rejected" | "sent";
  createdAt: string;
  updatedAt: string;
}

// DTO para crear una cotización
export interface CreateQuoteDTO {
  clientName: string;
  clientEmail: string;
  clientCompany: string;
  items: {
    productId: string;
    quantity: number;
  }[];
}

// DTO para actualizar el estado de una cotización
export interface UpdateQuoteStatusDTO {
  status: "pending" | "approved" | "rejected" | "sent";
}
