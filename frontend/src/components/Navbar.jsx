import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Home, Braces, ShieldEllipsis, Hash, Binary, Eraser, Sun, Moon } from "lucide-react";
import { cn } from "../utils/cn";
import { useTheme } from "../hooks/ThemeContext";

const links = [
  { name: "Home", to: "/", icon: Home },
  { name: "JSON Formatter", to: "/tools/json-formatter", icon: Braces },
  { name: "Password Generator", to: "/tools/password-generator", icon: ShieldEllipsis },
  { name: "UUID Generator", to: "/tools/uuid-generator", icon: Hash },
  { name: "Base64 Tool", to: "/tools/base64-converter", icon: Binary },
  { name: "Text Cleaner", to: "/tools/text-cleaner", icon: Eraser },
];

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="h-16 border-b border-zinc-800 bg-zinc-950 dark:bg-zinc-950 light:bg-white px-4 md:px-6 flex items-center justify-between sticky top-0 z-50 transition-colors duration-300">
      <Link to="/" className="flex items-center gap-2 text-xl font-bold text-zinc-100 light:text-zinc-900 hover:text-indigo-400 transition-colors">
        <img src="/logo.jpg" alt="QuickDevToolsHub Logo" className="h-8 w-8 object-cover rounded shadow-sm" />
        <span className="hidden sm:inline">QuickDevToolsHub</span>
        <span className="sm:hidden">QDTH</span>
      </Link>
      
      <div className="flex items-center gap-2 md:gap-6">
        <div className="hidden md:flex items-center gap-4 text-sm text-zinc-400 light:text-zinc-700">
          Faster, better, dev utilities.
        </div>

        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-lg bg-zinc-900 light:bg-zinc-100 text-zinc-400 light:text-zinc-700 hover:text-indigo-400 transition-all border border-zinc-800 light:border-zinc-200 shadow-sm"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <button 
          className="md:hidden p-2 text-zinc-400 light:text-zinc-700 hover:text-zinc-100 light:hover:text-zinc-900 transition-colors focus:outline-none"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileOpen && (
        <div className="absolute top-16 left-0 right-0 bg-zinc-900 border-b border-zinc-800 p-4 flex flex-col gap-2 md:hidden shadow-xl animate-in slide-in-from-top-2">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium transition-all group",
                    isActive
                      ? "bg-indigo-500/20 text-indigo-400 font-semibold"
                      : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                  )
                }
              >
                <Icon className="h-5 w-5 opacity-70 group-hover:opacity-100 transition-opacity" />
                {link.name}
              </NavLink>
            );
          })}
        </div>
      )}
    </nav>
  );
}
