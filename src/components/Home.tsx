import React, { useState } from 'react'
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
    label: 'TOTAL REVENUE',
    value: '$124,592.00',
    badge: { text: '+14.2%', tone: 'green' },
  },
  {
    icon: <FiShoppingCart className="w-4 h-4" />,
    iconBg: 'bg-indigo-50 text-indigo-600',
    label: 'ACTIVE ORDERS',
    value: '1,204',
    sub: 'Live Tracking',
  },
  {
    icon: <FiAlertTriangle className="w-4 h-4" />,
    iconBg: 'bg-rose-50 text-rose-600',
    label: 'STOCK ALERTS',
    value: '12 Items',
    badge: { text: '8 Critical', tone: 'amber' },
  },
  {
    icon: <FiCheckCircle className="w-4 h-4" />,
    iconBg: 'bg-amber-50 text-amber-600',
    label: 'FULFILLMENT RATE',
    value: '98.2%',
    sub: 'Past 24h',
  },
]

const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
const weeklyPoints = [40, 55, 35, 60, 78, 72, 88]
const monthlyPoints = [30, 45, 42, 58, 50, 65, 60, 74, 68, 80, 76, 90]

function buildPath(points: number[], width: number, height: number) {
  const step = width / (points.length - 1)
  const max = Math.max(...points)
  const min = Math.min(...points)
  const range = max - min || 1
  return points
    .map((p, i) => {
      const x = i * step
      const y = height - ((p - min) / range) * (height - 20) - 10
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

const quickActions = [
  {
    icon: <FiShoppingCart className="w-5 h-5" />,
    title: 'Create Order',
    desc: 'Draft a new fulfillment request',
  },
  {
    icon: <FiPackage className="w-5 h-5" />,
    title: 'Add Product',
    desc: 'Register new items in catalog',
  },
  {
    icon: <FiFileText className="w-5 h-5" />,
    title: 'Issue Invoice',
    desc: 'Generate billing for client',
  },
]

const orders = [
  { id: '#ORD-99420', customer: 'Bistro Le Monde', amount: '$2,410.50', date: 'Oct 24, 10:30 AM', status: 'Delivered' },
  { id: '#ORD-99418', customer: 'Northgate Foods', amount: '$1,120.00', date: 'Oct 24, 09:12 AM', status: 'In Transit' },
  { id: '#ORD-99411', customer: 'Willow & Vine', amount: '$860.75', date: 'Oct 23, 04:55 PM', status: 'Delivered' },
]

const statusTone: Record<string, string> = {
  Delivered: 'bg-emerald-50 text-emerald-600',
  'In Transit': 'bg-indigo-50 text-indigo-600',
  Pending: 'bg-amber-50 text-amber-600',
}

const Home = () => {
  const [range, setRange] = useState<'weekly' | 'monthly'>('weekly')
  const points = range === 'weekly' ? weeklyPoints : monthlyPoints
  const chartW = 640
  const chartH = 160
  const path = buildPath(points, chartW, chartH)

  const getFormattedDate = () => {
    const current = new Date()
    const months = ["January", "Febuarary", "March", "April", "MAY", "June", "July", "August", "September", "October", "November", "December"]
    
    const day = String(current.getDate()).padStart(2, '0')
    const month = months[current.getMonth()]
    const year = current.getFullYear()
    
    // return `${day}-${month}-${year}`
    return `${month} ${day}, ${year}`
  }

  return (
    <div className="min-h-full bg-gray-50 text-gray-900">
      <div className="w-full mx-auto p-4 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">Welcome back, Manager</h1>
            <p className="mt-1 text-sm text-gray-500 flex items-center gap-2">
              <span>{getFormattedDate()}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <FiDownload className="w-4 h-4" />
              Export PDF
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors">
              <FiRefreshCw className="w-4 h-4" />
              Refresh Data
            </button>
          </div>
        </div>

        {/* Stat cards - built from the original box-grid skeleton */}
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

        {/* Trends + Quick actions */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-4">
          {/* Order Volume Trends */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-start justify-between mb-1">
              <div>
                <h2 className="font-semibold text-gray-900">Order Volume Trends</h2>
                <p className="text-sm text-gray-500">Weekly performance metrics across all fulfillment nodes</p>
              </div>
              <div className="flex rounded-lg bg-gray-100 p-0.5 text-xs font-medium shrink-0">
                <button
                  onClick={() => setRange('weekly')}
                  className={`px-3 py-1.5 rounded-md transition-colors ${
                    range === 'weekly' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'
                  }`}
                >
                  WEEKLY
                </button>
                <button
                  onClick={() => setRange('monthly')}
                  className={`px-3 py-1.5 rounded-md transition-colors ${
                    range === 'monthly' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'
                  }`}
                >
                  MONTHLY
                </button>
              </div>
            </div>

            <div className="mt-4 w-full overflow-hidden">
              <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-40" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={`${path} L${chartW},${chartH} L0,${chartH} Z`} fill="url(#trendFill)" />
                <path d={path} fill="none" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="flex justify-between text-[11px] font-medium text-gray-400 px-1">
                {(range === 'weekly' ? days : days).map((d, i) => (
                  <span key={i} className={range === 'weekly' ? '' : 'hidden sm:inline'}>
                    {range === 'weekly' ? d : ''}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col">
            <h2 className="font-semibold text-gray-900 mb-3">Quick Actions</h2>
            <div className="space-y-2">
              {quickActions.map((a) => (
                <button
                  key={a.title}
                  className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/40 transition-colors text-left group"
                >
                  <span className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    {a.icon}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-medium text-gray-900">{a.title}</span>
                    <span className="block text-xs text-gray-500 truncate">{a.desc}</span>
                  </span>
                  <FiChevronRight className="w-4 h-4 text-gray-300 group-hover:text-indigo-500 transition-colors shrink-0" />
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-lg bg-indigo-50 border border-indigo-100 p-3">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-indigo-700">
                <FiClock className="w-3.5 h-3.5" />
                SYSTEM UPTIME
              </p>
              <p className="mt-1 text-xs text-indigo-700/80 leading-relaxed">
                Logistics relay servers are operational. Next maintenance window in 48h.
              </p>
            </div>
          </div>
        </div>

        {/* Live Order Status */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-gray-900">Live Order Status</h2>
            <button className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700">
              View All Orders
              <FiExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Table header - desktop only */}
          <div className="hidden md:grid grid-cols-[1fr_1.4fr_1fr_1fr_1fr_32px] gap-4 px-3 py-2 text-[11px] font-semibold text-gray-400 tracking-wide">
            <span>ORDER ID</span>
            <span>CUSTOMER</span>
            <span>AMOUNT</span>
            <span>DATE</span>
            <span>STATUS</span>
            <span />
          </div>

          <div className="divide-y divide-gray-100">
            {orders.map((o) => (
              <div
                key={o.id}
                className="grid grid-cols-2 md:grid-cols-[1fr_1.4fr_1fr_1fr_1fr_32px] gap-2 md:gap-4 items-center px-3 py-3 text-sm"
              >
                <span className="font-medium text-indigo-600">{o.id}</span>
                <span className="text-gray-700">{o.customer}</span>
                <span className="text-gray-900 font-medium">{o.amount}</span>
                <span className="text-gray-500 hidden md:block">{o.date}</span>
                <span>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusTone[o.status]}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {o.status}
                  </span>
                </span>
                <button className="hidden md:flex justify-end text-gray-400 hover:text-gray-600">
                  <FiMoreVertical className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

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

export default Home