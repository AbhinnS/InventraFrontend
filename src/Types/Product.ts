export interface Product {
    updated: number;
    maxStock: number;
    _id: string;
    name: string;
    sku: string;
    category: string;
    stock: number;
    price: number;
    status: "In Stock" | "Low Stock" | "Out of Stock";
  }