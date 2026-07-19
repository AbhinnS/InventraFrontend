import React, { useState } from 'react'
import { IoIosArrowForward } from "react-icons/io";
import Inventoryimage from "../assets/InventoryLogoM.png";
import { MdSpaceDashboard, MdSettings, MdLogout } from "react-icons/md";
import { FiBox } from "react-icons/fi";
import { HiOutlineReceiptTax } from "react-icons/hi";
import { BsCartFill } from "react-icons/bs";
import { IoAddCircle } from "react-icons/io5";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
    { name: "Dashboard", icon: MdSpaceDashboard, path: "/home" },
    { name: "Products", icon: FiBox, path: "/products" },
    { name: "Billing", icon: HiOutlineReceiptTax, path: "/billing" },
    { name: "Orders", icon: BsCartFill, path: "/orders" },
];

const Navbar = (forceOpen) => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    // hidden on mobile, flex from md breakpoint up
    <div className="hidden md:flex">
      <div
        className={`${
          isOpen ? "w-[260px]" : "w-[80px]"
        } bg-[#0f172a] h-screen transition-all duration-300 relative flex flex-col`}
      >
        {/* Title */}
        <div className="flex justify-center items-center py-4 h-25">
          {isOpen ? (
            <div className="flex justify-center ">
              <img
                src={Inventoryimage}
                alt="Inventra Logo"
                className="w-[100px] h-[100px] object-contain"
              />
            </div>
          ) : (
            <img
              src={Inventoryimage}
              alt="Inventra Logo"
              className="w-20 h-20 object-contain"
            />
          )}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute top-5 -right-3 bg-white rounded-full w-6 h-6 flex items-center justify-center shadow z-10 cursor-pointer"
        >
          <IoIosArrowForward
            className={`transition-transform duration-300 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {/* Nav Items */}
        <div className="flex flex-col gap-2 px-3 mt-4 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.name}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 h-11 rounded-lg transition-all duration-300 ${
                  isOpen ? "px-4" : "justify-center px-0"
                } ${
                  isActive
                    ? "bg-[#3b5bfd] text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="w-10 h-5" />
                {isOpen && (
                  <span className="font-medium text-sm">{item.name}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom section */}
        <div className="flex flex-col gap-3 px-3 pb-4">
          <button
            className={`flex items-center gap-2 h-11 bg-[#3b5bfd] rounded-lg text-white font-medium text-sm transition-all duration-300 ${
              isOpen ? "justify-center px-4" : "justify-center px-0"
            }`}
          >
            <IoAddCircle className="text-lg flex-shrink-0" />
            {isOpen && <span>New Invoice</span>}
          </button>

          <div className="flex flex-col gap-1 mt-2">
            <button
              className={`flex items-center gap-3 h-10 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-all duration-300 ${
                isOpen ? "px-4" : "justify-center px-0"
              }`}
            >
              <MdSettings className="w-10 h-5 flex-shrink-0" />
              {isOpen && <span className="text-sm">Settings</span>}
            </button>
            <button
              className={`flex items-center gap-3 h-10 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-all duration-300 ${
                isOpen ? "px-4" : "justify-center px-0"
              }`}
            >
              <MdLogout className="w-10 h-5 flex-shrink-0" />
              {isOpen && <span className="text-sm">Logout</span>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;