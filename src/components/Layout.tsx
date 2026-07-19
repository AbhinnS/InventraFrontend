import { Outlet } from "react-router-dom";
import { useState } from "react";
import Navbar from "./Navbar";
import TopNavbar from "./TopNavbar";
import MobileTopNavbar from "../components/MobileTopNav";
import MobileBottomNav from "../components/MobileBottomNav";

const Layout = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Desktop sidebar */}
      <Navbar />

      {/* Mobile drawer overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-[260px] h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Navbar forceOpen /> {/* see note below */}
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col min-h-0">
        {/* Desktop top navbar */}
        <TopNavbar />
        {/* Mobile top navbar */}
        <MobileTopNavbar onMenuClick={() => setDrawerOpen(true)} />

        {/* Page content, extra bottom padding on mobile for the tab bar */}
        <div className="flex-1 min-w-0 min-h-0 pb-20 md:pb-0 overflow-y-auto">
          <Outlet />
        </div>
      </div>

      {/* Mobile bottom tab bar */}
      <MobileBottomNav />
    </div>
  );
};

export default Layout;