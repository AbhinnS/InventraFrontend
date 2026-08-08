import React, { useEffect, useState } from "react";
import { CiCirclePlus } from "react-icons/ci";
import {
  FiTrendingUp,
  FiShoppingCart,
  FiAlertTriangle,
  FiCheckCircle,
  FiDownload,
  FiRefreshCw,
  FiChevronRight,
  FiPackage,
  FiFileText,
  FiClock,
  FiExternalLink,
  FiMoreVertical,
  FiEye,
  FiPrinter,
  FiEdit2,
} from "react-icons/fi";
import { useAppDispatch } from "../Hooks/useAppDispatch";
import { useAppSelector } from "../Hooks/useAppSelector";
import { fetchOrders } from "../Redux/Slice/OrderSlice";
type Stat = {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: string;
  badge?: { text: string; tone: "green" | "red" | "amber" };
  sub?: string;
};

const toneClasses: Record<"green" | "red" | "amber", string> = {
  green: "bg-emerald-50 text-emerald-600",
  red: "bg-rose-50 text-rose-600",
  amber: "bg-amber-50 text-amber-600",
};

const StatCard = ({ stat }: { stat: Stat }) => (
  <div className="w-1/2 md:w-full bg-white rounded-lg border border-gray-100 shadow-sm p-4 flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <span
        className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.iconBg}`}
      >
        {stat.icon}
      </span>
      {stat.badge && (
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${toneClasses[stat.badge.tone]}`}
        >
          {stat.badge.text}
        </span>
      )}
      {stat.sub && !stat.badge && (
        <span className="text-[11px] font-medium text-gray-400">
          {stat.sub}
        </span>
      )}
    </div>
    <div>
      <p className="text-[11px] font-semibold text-gray-400 tracking-wide">
        {stat.label}
      </p>
      <p className="text-xl font-semibold text-gray-900 mt-0.5">{stat.value}</p>
    </div>
    {stat.label === "FULFILLMENT RATE" && (
      <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full bg-indigo-500 rounded-full"
          style={{ width: "98%" }}
        />
      </div>
    )}
  </div>
);

const Orders = () => {
  const dispatch = useAppDispatch();

  const { list: orders, loading } = useAppSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const [search, setSearch] = useState("");

  const filteredOrders = orders.filter((order) => {
    return (
      order.orderNo.toLowerCase().includes(search.toLowerCase()) ||
      order.customerName.toLowerCase().includes(search.toLowerCase())
    );
  });
  const paymentBadge = (status: string) => {
    switch (status) {
      case "PAID":
        return "bg-green-100 text-green-700";

      case "PENDING":
        return "bg-yellow-100 text-yellow-700";

      case "SHIPPED":
        return "bg-blue-100 text-blue-700";

      default:
        return "bg-gray-100";
    }
  };
  const totalOrders = orders.length;

  const pendingOrders = orders.filter((o) => o.status === "PENDING").length;

  const shippedOrders = orders.filter((o) => o.status === "SHIPPED").length;

  const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
  const stats: Stat[] = [
    {
      icon: <FiTrendingUp className="w-4 h-4" />,
      iconBg: "bg-indigo-50 text-indigo-600",
      label: "TOTAL REVENUE",
      value: `₹${totalRevenue.toLocaleString()}`,
    },
    {
      icon: <FiShoppingCart className="w-4 h-4" />,
      iconBg: "bg-blue-50 text-blue-600",
      label: "TOTAL ORDERS",
      value: totalOrders.toString(),
    },
    {
      icon: <FiAlertTriangle className="w-4 h-4" />,
      iconBg: "bg-yellow-50 text-yellow-600",
      label: "PENDING",
      value: pendingOrders.toString(),
    },
    {
      icon: <FiCheckCircle className="w-4 h-4" />,
      iconBg: "bg-green-50 text-green-600",
      label: "SHIPPED",
      value: shippedOrders.toString(),
    },
  ];
  return (
    <>
      <div className="min-h-full bg-gray-50 text-gray-900">
        <div className="w-full mx-auto p-4 md:p-8 space-y-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
                Order Management
              </h1>
              <p className="mt-1 text-sm text-gray-500 flex items-center gap-2">
                <span>Real-time fulfillment tracking and reconcilation.</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-[#3b5bfd] text-sm font-medium text-white hover:bg-[#2a4ab5] transition-colors cursor-pointer">
                <CiCirclePlus className="w-4 h-4" />
                Create Order
              </button>
            </div>
          </div>
          {/* Stat cards */}
          <div className="w-full flex flex-col md:flex-row gap-4">
            <div className="w-full md:w-1/2 flex flex-row gap-4">
              {stats.slice(0, 2).map((s) => (
                <StatCard key={s.label} stat={s} />
              ))}
            </div>

            <div className="w-full md:w-1/2 flex flex-row gap-4">
              {stats.slice(2, 4).map((s) => (
                <StatCard key={s.label} stat={s} />
              ))}
            </div>
          </div>
          <div className="w-full flex flex-col md:flex-row gap-4">
            <div className="w-full bg-white rounded-lg border border-gray-100 shadow-sm p-4 flex flex-col md:flex-row gap-3 items-center">
              <span className="text-[11px] font-medium text-gray-400">
                <input
                  type="text"
                  placeholder="Filter by Order ID or Customer..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border rounded-lg px-4 py-2"
                />
              </span>

              <div className="flex flex-wrap gap-2"></div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-[1100px] w-full">
              <thead className="bg-slate-100">
                <tr>
                  <th>Order ID</th>

                  <th>Customer</th>

                  <th>Date</th>

                  <th>Amount</th>

                  <th>Payment</th>

                  <th>Status</th>

                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
  {filteredOrders.map((order) => (
    <tr key={order._id} className="border-b hover:bg-gray-50">
      <td className="px-4 py-4 text-center">{order.orderNo}</td>

      <td className="px-4 py-4">
        <div className="flex items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-semibold">
            {order.customerName
              .split(" ")
              .map((x) => x[0])
              .join("")}
          </div>

          <div className="text-left">
            <p className="font-medium">{order.customerName}</p>
            <p className="text-xs text-gray-500">{order.contactEmail}</p>
          </div>
        </div>
      </td>

      <td className="px-4 py-4 text-center">
        {new Date(order.createdAt).toLocaleDateString()}
      </td>

      <td className="px-4 py-4 text-center font-medium">
        ₹{order.amount.toLocaleString()}
      </td>

      <td className="px-4 py-4 text-center">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${paymentBadge(
            order.status
          )}`}
        >
          {order.status}
        </span>
      </td>

      <td className="px-4 py-4">
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span>{order.status}</span>
        </div>
      </td>

      <td className="px-4 py-4">
        <div className="flex justify-center gap-3">
          <button className="p-2 rounded-md hover:bg-gray-100">
            <FiEdit2 />
          </button>
        </div>
      </td>
    </tr>
  ))}
</tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Orders;
