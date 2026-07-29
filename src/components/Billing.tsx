import React, { useEffect, useMemo, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";
import { useAppDispatch } from "../Hooks/useAppDispatch";

import { useAppSelector } from "../Hooks/useAppSelector";

import {
  fetchOrders,
  issueInvoice,
  clearInvoiceStatus,
  type Order,
  type InvoiceLineItem,
} from "../Redux/Slice/OrderSlice"; // adjust path to match your Slice/ folder

const companyName = "Hungry Heart Enterprise Solutions";

const companyAddress = "123 Innovation Drive, Silicon Valley, CA 94025";

const currency = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

const statusStyles: Record<Order["status"], string> = {
  PAID: "bg-green-100 text-green-700",

  PENDING: "bg-amber-100 text-amber-700",

  SHIPPED: "bg-gray-100 text-gray-700",
};

let nextLineItemId = 1;

const newLineItem = (): InvoiceLineItem => ({
  id: `li-${nextLineItemId++}`,

  description: "",

  qty: 1,

  unitPrice: 0,
});

const Billing = () => {
  const dispatch = useAppDispatch();
  const invoiceRef = useRef<HTMLDivElement>(null);
  const {
    list: orders,

    loading,

    error,

    invoiceSaving,

    invoiceError,
  } = useAppSelector((state) => state.orders);

  const [selectedOrderId, setSelectedOrderId] = useState<string>("");

  const [lineItems, setLineItems] = useState<InvoiceLineItem[]>([]);

 // const taxRate = 0.085;

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const selectedOrder: Order | undefined = useMemo(
    () => orders.find((o: Order) => o._id === selectedOrderId),

    [orders, selectedOrderId],
  );
  useEffect(() => {
  if (!selectedOrder) {
    setLineItems([]);
    return;
  }

  setLineItems(
    selectedOrder.items.map((item) => ({
      id: item.productId,
      description: item.productName,
      qty: item.quantity,
      unitPrice: item.unitPrice,
    }))
  );
}, [selectedOrder]);

  const invoiceNumber = useMemo(() => {
    if (!selectedOrder) return null;

    const year = new Date().getFullYear();

    const orderSuffix = selectedOrder.orderNo.replace(/\D/g, ""); // digits from "ORD-9921" -> "9921"

    return `INV-${year}-${orderSuffix}`;
  }, [selectedOrder]);

  // const subtotal = lineItems.reduce(
  //   (sum, li) => sum + li.qty * li.unitPrice,

  //   0,
  // );

  // const taxAmount = subtotal * taxRate;

  // const total = subtotal + taxAmount;

  const subtotal = selectedOrder?.subtotal ?? 0;

const taxRate = selectedOrder?.taxRate ?? 0;

const taxAmount = selectedOrder?.taxAmount ?? 0;

const total = selectedOrder?.amount ?? 0;

  const updateLineItem = (id: string, patch: Partial<InvoiceLineItem>) => {
    setLineItems((items) =>
      items.map((li) => (li.id === id ? { ...li, ...patch } : li)),
    );
  };

  const handleIssueInvoice = () => {
    if (!selectedOrder || !invoiceNumber) return;

    dispatch(
      issueInvoice({
        invoiceNumber,

        orderId: selectedOrder._id,

        customerName: selectedOrder.customerName,

        billingAddress: selectedOrder.billingAddress,

        lineItems,

        subtotal,

        taxRate,

        taxAmount,

        total,

        status: "issued",
      }),
    );
  };

  const recentOrders = orders.slice(0, 5);

  const totalVolume = orders.reduce(
    (sum: number, o: Order) => sum + o.amount,

    0,
  );
  const handlePrint = useReactToPrint({
    contentRef: invoiceRef,
    documentTitle: invoiceNumber ?? "Invoice",
  });
  return (
    <div className="w-full h-full flex flex-col md:flex-row gap-4 bg-[#f4f6fb] p-4">
      {/* LEFT: Invoice Generator */}

      <div className="w-full md:w-1/2 flex flex-col">
        {!selectedOrder ? (
          <div className="flex-1 flex items-center justify-center bg-white rounded-lg border border-gray-200">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800">
                No Order Selected
              </h2>

              <p className="mt-2 text-gray-500">
                Select an order from the right side to generate an invoice.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
                  Invoice Generator
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                  Invoice for Order #{selectedOrder.orderNo}
                </p>
              </div>

              <div className="flex items-center gap-2 no-print">
                 <button
                    onClick={handlePrint}
                    className="px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-100"
                  >
                    Print Invoice
                  </button>
                <button
                  onClick={handleIssueInvoice}
                  disabled={invoiceSaving}
                  className="px-4 py-2 rounded-lg bg-[#3b5bfd] text-white disabled:opacity-50"
                >
                  {invoiceSaving ? "Issuing..." : "Issue Invoice"}
                </button>
              </div>
            </div>

            <div
              ref={invoiceRef}
              className="mt-5 border border-gray-200 rounded-lg bg-white p-5"
            >
              {/* Header */}

              <div className="flex flex-col sm:flex-row sm:justify-between gap-6">
                <div>
                  <p className="text-xs uppercase font-bold text-[#3b5bfd]">
                    Bill From
                  </p>

                  <p className="font-bold mt-1">{companyName}</p>

                  <p className="text-sm text-gray-500">{companyAddress}</p>
                </div>

                <div className="sm:text-right">
                  <p className="text-xs uppercase font-bold text-[#3b5bfd]">
                    Invoice #
                  </p>

                  <p className="font-bold">{invoiceNumber}</p>

                  <p className="text-xs text-gray-500">
                    {new Date().toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Customer */}

              <div className="mt-8 border-t pt-5">
                <p className="text-xs uppercase font-bold text-gray-500">
                  Bill To
                </p>

                <p className="font-semibold mt-2">
                  {selectedOrder.customerName}
                </p>

                <p className="text-sm text-gray-600">
                  {selectedOrder.billingAddress}
                </p>

                <p className="text-sm text-gray-600">
                  {selectedOrder.contactEmail}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-4 sm:flex sm:gap-8">
                  <div>
                    <p className="text-xs text-gray-400">Order No</p>

                    <p className="font-medium">{selectedOrder.orderNo}</p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Status</p>

                    <p className="font-medium">{selectedOrder.status}</p>
                  </div>
                </div>
              </div>

              {/* Line Items */}

              <div className="mt-8 overflow-x-auto">
                <div className="grid min-w-[500px] grid-cols-[2fr_70px_100px_100px] font-bold text-xs uppercase border-b pb-2">
                  <span>Description</span>

                  <span className="text-center">Qty</span>

                  <span className="text-right">Price</span>

                  <span className="text-right">Total</span>
                </div>

                {lineItems.map((li) => (
                  <div
                    key={li.id}
                    className="grid min-w-[500px] grid-cols-[2fr_70px_100px_100px] py-3 border-b"
                  >
                    <input
                      className="outline-none"
                      value={li.description}
                      onChange={(e) =>
                        updateLineItem(li.id, {
                          description: e.target.value,
                        })
                      }
                    />

                    <input
                      type="number"
                      className="w-14 mx-auto border rounded text-center"
                      value={li.qty}
                      onChange={(e) =>
                        updateLineItem(li.id, {
                          qty: Number(e.target.value),
                        })
                      }
                    />

                    <span className="text-right">{currency(li.unitPrice)}</span>

                    <span className="text-right font-semibold">
                      {currency(li.qty * li.unitPrice)}
                    </span>
                  </div>
                ))}

                <button
                  onClick={() =>
                    setLineItems((items) => [...items, newLineItem()])
                  }
                  className="mt-3 text-[#3b5bfd] no-print"
                >
                  + Add Line Item
                </button>
              </div>

              {/* Totals */}

              <div className="mt-8 flex justify-end">
                <div className="w-64">
                  <div className="flex justify-between">
                    <span>Subtotal</span>

                    <span>{currency(subtotal)}</span>
                  </div>

                  <div className="flex justify-between mt-2">
                    <span>Tax</span>

                    <span>{currency(taxAmount)}</span>
                  </div>

                  <div className="flex justify-between mt-3 pt-3 border-t font-bold text-lg">
                    <span>Total</span>

                    <span>{currency(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* RIGHT: Recent Orders */}

      <div className="w-full md:w-1/2 flex flex-col">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Recent Orders
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Status of your latest processed orders.
            </p>
          </div>

          <button className="text-sm font-medium text-[#3b5bfd] hover:underline">
            View All →
          </button>
        </div>

        <div className="mt-5 flex-1 border border-gray-200 rounded-lg bg-white overflow-hidden flex flex-col">
          <div className="grid grid-cols-4 text-xs font-bold tracking-wide text-gray-400 uppercase px-5 py-3 border-b border-gray-200">
            <span>Order ID</span>

            <span>Customer</span>

            <span>Amount</span>

            <span>Status</span>
          </div>

          {loading && (
            <p className="px-5 py-4 text-sm text-gray-500">Loading orders...</p>
          )}

          {/* {recentOrders.map((o: Order) => (

            <div

              key={o._id}

              className="grid grid-cols-4 items-center px-5 py-3 border-b border-gray-100 text-sm"

            >

              <span className="font-medium text-[#3b5bfd]">#{o.orderNo}</span>

              <span className="text-gray-800">{o.customerName}</span>

              <span className="text-gray-800">{currency(o.amount)}</span>

              <span

                className={`w-fit px-2 py-0.5 rounded text-xs font-bold uppercase ${statusStyles[o.status]}`}

              >

                {o.status}

              </span>

            </div>

          ))} */}

          {recentOrders.map((o: Order) => (
            <div
              key={o._id}
              onClick={() => setSelectedOrderId(o._id)}
              className={`grid grid-cols-4 items-center px-5 py-3 border-b text-sm cursor-pointer transition-all

                ${
                  selectedOrderId === o._id
                    ? "bg-blue-50 border-l-4 border-l-[#3b5bfd]"
                    : "hover:bg-gray-50"
                }`}
            >
              <span className="font-medium text-[#3b5bfd]">#{o.orderNo}</span>

              <span>{o.customerName}</span>

              <span>{currency(o.amount)}</span>

              <span
                className={`w-fit px-2 py-1 rounded text-xs font-bold uppercase ${statusStyles[o.status]}`}
              >
                {o.status}
              </span>
            </div>
          ))}

          <div className="mt-auto flex items-center justify-between px-5 py-4 bg-gray-50 text-sm">
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">
                Total Volume
              </p>

              <p className="font-bold text-gray-800">{currency(totalVolume)}</p>
            </div>

            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">
                Open Orders
              </p>

              <p className="font-bold text-gray-800">
                {orders.filter((o: Order) => o.status !== "PAID").length}
              </p>
            </div>

            <p className="text-xs italic text-gray-400">Last sync: just now</p>
          </div>
        </div>

        <div className="mt-4 h-32 rounded-lg bg-[#0e1526]" />
      </div>
    </div>
  );
};

export default Billing;
