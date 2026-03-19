import { NavLink } from "react-router-dom";
import { cn } from "../utils/cn";
import { Home } from "lucide-react";
import { toolCategories } from "../data/tools";

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-zinc-800 light:border-zinc-200 bg-zinc-950/50 light:bg-white backdrop-blur-sm h-[calc(100vh-4rem)] sticky top-0 overflow-y-auto no-scrollbar hidden md:block flex-shrink-0 transition-colors duration-300">
      <div className="p-4 flex flex-col gap-8">
        <div>
          <NavLink
            to="/"
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all group mb-4",
                isActive
                  ? "bg-indigo-500/10 text-indigo-400 font-semibold border border-indigo-500/20"
                  : "text-zinc-400 light:text-zinc-700 hover:bg-zinc-900/80 light:hover:bg-white hover:text-zinc-100 light:hover:text-zinc-900"
              )
            }
          >
            <Home className="h-4 w-4 opacity-70 group-hover:opacity-100 transition-opacity" />
            Home
          </NavLink>
        </div>

        {toolCategories.map((category) => (
          <div key={category.name} className="space-y-2">
            <h3 className="text-[10px] font-bold text-zinc-500 light:text-zinc-600 uppercase tracking-[0.2em] px-3 mb-3">
              {category.name}
            </h3>
            <div className="flex flex-col gap-1">
              {category.links.map((link) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all group",
                        isActive
                          ? "bg-indigo-500/10 text-indigo-400 font-semibold border-l-2 border-indigo-500 rounded-l-none"
                          : "text-zinc-400 light:text-zinc-700 hover:bg-zinc-900/80 light:hover:bg-zinc-100 hover:text-zinc-100 light:hover:text-zinc-900"
                      )
                    }
                  >
                    <Icon className="h-4 w-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
