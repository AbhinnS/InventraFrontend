import type { Product } from "../Types/Product";

export const sampleProducts: Product[] = [
  {
      _id: "1",
      name: "Chocolate Cake",
      sku: "CK-001",
      category: "Cakes",
      stock: 120,
      price: 450,
      status: "In Stock",
      updated: 0,
      maxStock: 0
  },
  {
      _id: "2",
      name: "Vanilla Cake",
      sku: "CK-002",
      category: "Cakes",
      stock: 35,
      price: 390,
      status: "Low Stock",
      updated: 0,
      maxStock: 0
  },
  {
      _id: "3",
      name: "Marie Biscuit",
      sku: "BS-001",
      category: "Biscuits",
      stock: 180,
      price: 40,
      status: "In Stock",
      updated: 0,
      maxStock: 0
  },
];