import React, { useState } from 'react'
import { IoSearch } from "react-icons/io5";
import { IoIosNotificationsOutline } from "react-icons/io";
import { BsGrid3X3GapFill } from "react-icons/bs";

interface TopNavbarProps {
  user?: {
    name: string;
    role: string;
    avatarUrl: string;
  };
  hasNotifications?: boolean;
}

const TopNavbar = ({ user, hasNotifications }: TopNavbarProps) => {
  const [query, setQuery] = useState("");

  return (
    // hidden on mobile, flex from md breakpoint up
    <div className="hidden md:flex h-16 border-b border-gray-300 items-center justify-between px-8">
      {/* Search */}
      <div className="relative w-[40vw] h-10">
        <IoSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-lg" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="w-full h-full bg-slate-100 rounded-lg pl-11 pr-4 text-sm text-slate-700 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#3b5bfd] transition-all duration-200"
        />
      </div>

      {/* Right side */}
      <div className="h-10 flex items-center gap-5">
        <div className="h-10 relative cursor-pointer">
          <IoIosNotificationsOutline className="h-10 text-3xl text-slate-700" />
          {hasNotifications && (
            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
          )}
        </div>

        <BsGrid3X3GapFill className="h-10 text-2xl text-slate-700 cursor-pointer" />

        <div className="w-px h-8 bg-slate-300" />

        <div className="text-right leading-tight">
          <p className="font-bold text-slate-900 text-base">
            {user?.role ?? "Loading..."}
          </p>
          <p className="text-slate-400 text-base">{user?.name ?? ""}</p>
        </div>

        <div className="w-12 h-12 rounded-2xl border-2 border-[#3b5bfd] p-0.5 overflow-hidden">
          {user?.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            <div className="w-full h-full bg-slate-200 rounded-xl animate-pulse" />
          )}
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;