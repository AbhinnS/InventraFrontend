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
import { CiCirclePlus } from "react-icons/ci";
import { useAppDispatch } from "../Hooks/useAppDispatch";
import { useAppSelector } from "../Hooks/useAppSelector";
import { setCategory, setCurrentPage } from "../Redux/Slice/ProductSlice";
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
const handleClick = () => {}
  const Products = () => {

    const categories = [
      "All Categories",
      "Cakes",
      "Namkeen",
      "Masala",
      "Batter",
      "Biscuits",
    ];
    const dispatch = useAppDispatch();
  
  const {
    currentPage,
    pageSize,
  } = useAppSelector((state) => state.product);
  
    const activeCategory = useAppSelector(
        state => state.product.activeCategory
    );
  
    const products = useAppSelector(
        state => state.product.products
    );
    const filteredProducts =
    activeCategory === "All Categories"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );
  
  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <>
      <div className="min-h-full bg-gray-50 text-gray-900">
        <div className="w-full mx-auto p-4 md:p-8 space-y-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
                Product Catalog
              </h1>
              <p className="mt-1 text-sm text-gray-500 flex items-center gap-2">
                <span>
                  Manage your inventory, SKUs, and pricing models across all
                  regions.
                </span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <CiCirclePlus className="w-4 h-4" />
                Add Products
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

          {/* Filter */}
          <div className="w-full flex flex-col md:flex-row gap-4">
            <div className="w-full bg-white rounded-lg border border-gray-100 shadow-sm p-4 flex flex-col md:flex-row gap-3 items-center">
              <span className="text-[11px] font-medium text-gray-400">
                FILTER BY:
              </span>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => dispatch(setCategory(category))}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeCategory === category
                        ? "bg-[#2563eb] text-white"
                        : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="w-full">
            <div className="w-full bg-white rounded-lg border border-gray-100 shadow-sm p-4">
              <div className="w-full overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead className="bg-slate-50 border-b border-gray-200">
                    <tr className="text-[11px] uppercase tracking-wider text-gray-500">
                      <th className="w-12 px-5 py-4">
                        <input type="checkbox" />
                      </th>

                      <th className="px-5 py-4 text-left">Product Name</th>
                      <th className="px-5 py-4 text-left">SKU</th>
                      <th className="px-5 py-4 text-left">Category</th>
                      <th className="px-5 py-4 text-left">Stock</th>
                      <th className="px-5 py-4 text-left">Price</th>
                      <th className="px-5 py-4 text-left">Supplier</th>
                    </tr>
                  </thead>

                  <tbody>
    
                    {currentProducts.map((product) => {
                
                      const percent =
                        (product.stock / product.maxStock) * 100;
                
                      return (
                
                        <tr
                          key={product._id}
                          className="border-b border-gray-100 hover:bg-slate-50 transition"
                        >
                
                          {/* Checkbox */}
                
                          <td className="px-5 py-5">
                            <input
                              type="checkbox"
                              className="rounded border-gray-300"
                            />
                          </td>
                
                          {/* Product */}
                
                          <td className="px-5 py-5">
                
                            <div className="flex items-center gap-4">
                
                              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                
                                <FiPackage
                                  className="text-blue-600"
                                  size={22}
                                />
                
                              </div>
                
                              <div>
                
                                <h3 className="font-semibold text-gray-800">
                
                                  {product.name}
                
                                </h3>
                
                                <p className="text-xs text-gray-500 mt-1">
                
                                  Last updated {product.updated}
                
                                </p>
                
                              </div>
                
                            </div>
                
                          </td>
                
                          {/* SKU */}
                
                          <td className="px-5">
                
                            <span className="text-gray-600">
                
                              {product.sku}
                
                            </span>
                
                          </td>
                
                          {/* Category */}
                
                          <td className="px-5">
                
                            <span className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                
                              {product.category}
                
                            </span>
                
                          </td>
                
                          {/* Stock */}
                
                          <td className="px-5 w-60">
                
                            <div className="flex items-center gap-3">
                
                              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                
                                <div
                                  className={`h-full rounded-full ${
                                    percent < 30
                                      ? "bg-red-500"
                                      : percent < 60
                                      ? "bg-yellow-500"
                                      : "bg-blue-600"
                                  }`}
                                  style={{
                                    width: `${percent}%`,
                                  }}
                                />
                
                              </div>
                
                              <span className="text-sm text-gray-600 w-10">
                
                                {product.stock}
                
                              </span>
                
                            </div>
                
                          </td>
                
                          {/* Price */}
                
                          <td className="px-5 font-semibold text-gray-800">
                
                            ₹{product.price}
                
                          </td>
                
                          {/* Action */}
                
                          <td className="px-5 text-center">
                
                            <button className="w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center">
                
                              <FiMoreVertical size={18} />
                
                            </button>
                
                          </td>
                
                        </tr>
                
                      );
                
                    })}
                
                  </tbody>
                </table>              
              </div>

                    {/* Previous

                    <button
                      disabled={currentPage === 1}
                      onClick={() =>
                        dispatch(setCurrentPage(currentPage - 1))
                      }
                      className={`px-3 py-2 rounded-lg border text-sm transition ${
                        currentPage === 1
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-white hover:bg-gray-50"
                      }`}
                    >
                      Previous
                    </button>


                    {Array.from({ length: totalPages }).map((_, index) => {
                      const page = index + 1;

                      return (
                        <button
                          key={page}
                          onClick={() => dispatch(setCurrentPage(page))}
                          className={`w-10 h-10 rounded-lg text-sm font-medium transition ${
                            currentPage === page
                              ? "bg-blue-600 text-white"
                              : "bg-white border border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}


                    <button
                      disabled={currentPage === totalPages}
                      onClick={() =>
                        dispatch(setCurrentPage(currentPage + 1))
                      }
                      className={`px-3 py-2 rounded-lg border text-sm transition ${
                        currentPage === totalPages
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-white hover:bg-gray-50"
                      }`}
                    >
                      Next
                    </button> */}
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between px-6 py-4 border-t border-gray-200 bg-white">

                      <p className="text-sm text-gray-500">
                        Showing{" "}
                        <span className="font-medium">
                          {(currentPage - 1) * pageSize + 1}
                        </span>
                        {" - "}
                        <span className="font-medium">
                          {Math.min(currentPage * pageSize, filteredProducts.length)}
                        </span>{" "}
                        of{" "}
                        <span className="font-medium">
                          {filteredProducts.length}
                        </span>{" "}
                        entries
                      </p>

                      <div className="flex flex-wrap items-center justify-end gap-2">

                        <button
                          disabled={currentPage === 1}
                          onClick={() => dispatch(setCurrentPage(currentPage - 1))}
                          className={`px-3 py-2 rounded-lg border text-sm transition ${
                            currentPage === 1
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-white hover:bg-gray-50"
                          }`}
                        >
                          Previous
                        </button>

                        {Array.from({ length: totalPages }).map((_, index) => {
                          const page = index + 1;

                          return (
                            <button
                              key={page}
                              onClick={() => dispatch(setCurrentPage(page))}
                              className={`w-10 h-10 rounded-lg text-sm font-medium transition ${
                                currentPage === page
                                  ? "bg-blue-600 text-white"
                                  : "bg-white border border-gray-200 hover:bg-gray-50"
                              }`}
                            >
                              {page}
                            </button>
                          );
                        })}

                        <button
                          disabled={currentPage === totalPages}
                          onClick={() => dispatch(setCurrentPage(currentPage + 1))}
                          className={`px-3 py-2 rounded-lg border text-sm transition ${
                            currentPage === totalPages
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-white hover:bg-gray-50"
                          }`}
                        >
                          Next
                        </button>

                      </div>

                      </div>

                  </div>
              </div>
            </div>
          </div>
    </>
  );
};

export default Products