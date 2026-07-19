import React from 'react'
import { HiMenu } from "react-icons/hi";

interface MobileTopNavbarProps {
  onMenuClick: () => void;
  title?: string;
}

const MobileTopNavbar = ({ onMenuClick, title = "HungryHeaart" }: MobileTopNavbarProps) => {
  return (
    <div className="flex md:hidden h-16 bg-slate-50 border-b border-slate-200 items-center justify-between px-5">
      <div className="flex items-center gap-3">
        <h1 className="text-xl font-bold text-slate-900">{title}</h1>
      </div>

      <button className="w-9 h-9 rounded-full bg-indigo-200 flex items-center justify-center">
        <span className="w-1 h-1 bg-indigo-700 rounded-full" />
      </button>
    </div>
  );
};

export default MobileTopNavbar;