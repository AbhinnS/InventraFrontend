import React from "react";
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
} from 'react-icons/fi'
type Stat = {
  icon: React.ReactNode
  iconBg: string
  label: string
  value: string
  badge?: { text: string; tone: 'green' | 'red' | 'amber' }
  sub?: string
}

const toneClasses: Record<'green' | 'red' | 'amber', string> = {
  green: 'bg-emerald-50 text-emerald-600',
  red: 'bg-rose-50 text-rose-600',
  amber: 'bg-amber-50 text-amber-600',
}

const stats: Stat[] = [
  {
    icon: <FiTrendingUp className="w-4 h-4" />,
    iconBg: 'bg-indigo-50 text-indigo-600',
    label: 'TOTAL Orders',
    value: '$124,592.00',
  },
  {
    icon: <FiShoppingCart className="w-4 h-4" />,
    iconBg: 'bg-indigo-50 text-indigo-600',
    label: 'Pending Fulfillment',
    value: '1,204',
  },
  {
    icon: <FiAlertTriangle className="w-4 h-4" />,
    iconBg: 'bg-rose-50 text-rose-600',
    label: 'Shipped Today',
    value: '12 Items',
  },
  {
    icon: <FiCheckCircle className="w-4 h-4" />,
    iconBg: 'bg-amber-50 text-amber-600',
    label: 'RETURNS / ISSUES',
    value: '98.2%',
  },
]
const StatCard = ({ stat }: { stat: Stat }) => (
  <div className="w-1/2 md:w-full bg-white rounded-lg border border-gray-100 shadow-sm p-4 flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${stat.iconBg}`}>{stat.icon}</span>
      {stat.badge && (
        <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${toneClasses[stat.badge.tone]}`}>
          {stat.badge.text}
        </span>
      )}
      {stat.sub && !stat.badge && <span className="text-[11px] font-medium text-gray-400">{stat.sub}</span>}
    </div>
    <div>
      <p className="text-[11px] font-semibold text-gray-400 tracking-wide">{stat.label}</p>
      <p className="text-xl font-semibold text-gray-900 mt-0.5">{stat.value}</p>
    </div>
    {stat.label === 'FULFILLMENT RATE' && (
      <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
        <div className="h-full bg-indigo-500 rounded-full" style={{ width: '98%' }} />
      </div>
    )}
  </div>
)
const Orders = () => {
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
                <span>
                  Real-time fulfillment tracking and reconcilation.
                </span>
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
        </div>
      </div>
    </>
  );
};

export default Orders;
