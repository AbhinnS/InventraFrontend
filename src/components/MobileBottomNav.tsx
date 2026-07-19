import React from 'react'
import { MdSpaceDashboard } from "react-icons/md";
import { FiBox } from "react-icons/fi";
import { HiOutlineReceiptTax } from "react-icons/hi";
import { BsCartFill } from "react-icons/bs";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { name: "Dashboard", icon: MdSpaceDashboard, path: "/home" },
  { name: "Products", icon: FiBox, path: "/products" },
  { name: "Billing", icon: HiOutlineReceiptTax, path: "/billing" },
  { name: "Orders", icon: BsCartFill, path: "/orders" },
];

const MobileBottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    // flex on mobile, hidden from md breakpoint up, fixed to bottom
    <div className="flex md:hidden h-20 bg-white border-t border-slate-200 items-center justify-around px-2 fixed bottom-0 left-0 right-0 z-20">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 cursor-pointer"
          >
            <Icon
              className={`text-2xl ${
                isActive ? "text-[#3b5bfd]" : "text-slate-500"
              }`}
            />
            <span
              className={`text-xs font-medium ${
                isActive ? "text-[#3b5bfd]" : "text-slate-500"
              }`}
            >
              {item.name}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default MobileBottomNav;