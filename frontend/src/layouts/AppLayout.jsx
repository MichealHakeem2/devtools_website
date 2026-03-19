import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import { Footer } from "../components/Footer";

export function AppLayout() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen bg-zinc-950 light:bg-white text-zinc-50 light:text-zinc-900 flex flex-col font-sans transition-colors duration-300">
      <Navbar />
      <div className="flex flex-1 overflow-hidden relative">
        {!isHome && <Sidebar />}
        <main className="flex-1 overflow-y-auto no-scrollbar">
          <div className="w-full animate-in fade-in duration-500">
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
