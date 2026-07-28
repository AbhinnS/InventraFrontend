import type { Order } from "../Redux/Slice/OrderSlice";

export const sampleOrders: Order[] = [
  {
    _id: "1",
    orderNo: "ORD-1001",

    customerName: "Rahul Sharma",
    billingAddress: "Sector 45, Gurgaon",
    contactEmail: "rahul@gmail.com",

    items: [
      {
        productId: "1",
        productName: "Chocolate Cake",
        sku: "CK-001",
        quantity: 2,
        unitPrice: 450,
        total: 900,
      },
      {
        productId: "3",
        productName: "Marie Biscuit",
        sku: "BS-001",
        quantity: 5,
        unitPrice: 40,
        total: 200,
      },
    ],

    subtotal: 1100,
    taxRate: 0.18,
    taxAmount: 198,
    amount: 1298,

    status: "PENDING",
    createdAt: "2026-07-29T10:30:00Z",
  },

  {
    _id: "2",
    orderNo: "ORD-1002",

    customerName: "Amit Kumar",
    billingAddress: "Noida Sector 62",
    contactEmail: "amit@gmail.com",

    items: [
      {
        productId: "2",
        productName: "Vanilla Cake",
        sku: "CK-002",
        quantity: 1,
        unitPrice: 390,
        total: 390,
      },
      {
        productId: "1",
        productName: "Chocolate Cake",
        sku: "CK-001",
        quantity: 3,
        unitPrice: 450,
        total: 1350,
      },
    ],

    subtotal: 1740,
    taxRate: 0.18,
    taxAmount: 313.2,
    amount: 2053.2,

    status: "PAID",
    createdAt: "2026-07-28T15:20:00Z",
  },
];