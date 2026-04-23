import { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { 
  Menu, X, Home, Braces, ShieldCheck, Hash, 
  Binary, Eraser, Mail, Briefcase, ChevronDown, 
  Terminal, Search, Cpu, Target, FileText, 
  Lock, Globe, LayoutDashboard, Database, Info, Scale, AlertTriangle,
  Sun, Moon, BookOpen, Book
} from "lucide-react";
import { cn } from "../utils/cn";
import { useTheme } from "../hooks/ThemeContext";

const categories = [
  {
    name: "Career Hub",
    icon: Briefcase,
    links: [
      { name: "ATS Resume Checker", to: "/resume-ats-checker", icon: FileText },
      { name: "AI CV Analyzer", to: "/cv-analyzer", icon: Target },
      { name: "Job Description Matcher", to: "/job-matcher", icon: LayoutDashboard },
      { name: "Cover Letter Generator", to: "/cover-letter-generator", icon: FileText },
      { name: "LinkedIn Bio Generator", to: "/linkedin-bio-generator", icon: Target },
    ]
  },
  {
    name: "Dev Utilities",
    icon: Terminal,
    links: [
      { name: "JSON Formatter", to: "/json-formatter", icon: Braces },
      { name: "Base64 Converter", to: "/base64-converter", icon: Binary },
      { name: "JWT Decoder", to: "/jwt-decoder", icon: Lock },
      { name: "SQL Formatter", to: "/sql-formatter", icon: Database },
      { name: "UUID Generator", to: "/uuid-generator", icon: Hash },
      { name: "Text Diff Tool", to: "/text-diff", icon: Eraser },
    ]
  },
  {
    name: "SEO Tools",
    icon: Search,
    links: [
      { name: "Sitemap Generator", to: "/sitemap-generator", icon: Globe },
      { name: "Robots.txt Generator", to: "/robots-txt-generator", icon: Cpu },
      { name: "Meta Tag Generator", to: "/meta-tag-generator", icon: Hash },
      { name: "Keyword Density", to: "/keyword-density", icon: Search },
    ]
  },
  {
    name: "Guides",
    icon: BookOpen,
    links: [
      { name: "Expert Knowledge Hub", to: "/guides", icon: Info },
      { name: "Technical Glossary", to: "/glossary", icon: Book },
      { name: "ATS Optimization", to: "/guides/ats-optimization", icon: Target },
      { name: "Secure Data Handling", to: "/guides/secure-data-handling", icon: ShieldCheck },
      { name: "JSON Best Practices", to: "/guides/json-best-practices", icon: Braces },
    ]
  },
  {
    name: "Platform",
    icon: ShieldCheck,
    links: [
      { name: "About Manifest", to: "/about", icon: Info },
      { name: "Glossary Artifacts", to: "/glossary", icon: Book },
      { name: "Privacy Policy", to: "/privacy", icon: Lock },
      { name: "Disclaimer Node", to: "/disclaimer", icon: AlertTriangle },
      { name: "Terms of Service", to: "/terms", icon: Scale },
      { name: "Contact Support", to: "/contact", icon: Mail },
    ]
  }
];

export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { theme, toggleTheme } = useTheme();
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="h-20 border-b border-zinc-200 dark:border-zinc-900 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl px-6 md:px-12 flex items-center justify-between sticky top-0 z-[100] transition-all duration-500">
      <Link to="/" className="flex items-center gap-3 text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic hover:scale-105 transition-transform">
        <div className="h-10 w-10 flex items-center justify-center bg-zinc-900 rounded-xl shadow-lg border border-zinc-800 overflow-hidden">
           <img src="/logo.jpg" alt="QuickDevToolsHub Logo" className="h-full w-full object-cover" />
        </div>
        <span className="hidden lg:inline text-xl">QuickDev<span className="text-indigo-600">Tools</span>Hub</span>
        <span className="lg:hidden">QDTH</span>
      </Link>
      
      <div className="hidden lg:flex items-center gap-1">
        <NavLink to="/" className={({ isActive }) => cn("px-4 py-2 text-xs font-black uppercase tracking-widest italic rounded-xl transition-all", isActive ? "text-indigo-500 bg-indigo-500/5 shadow-inner" : "text-zinc-500 hover:text-indigo-500 hover:bg-zinc-50 dark:hover:bg-zinc-900")}>Home</NavLink>
        
        <div className="flex gap-1" ref={dropdownRef}>
           {categories.map((cat, i) => {
              const Icon = cat.icon;
              const isActive = activeDropdown === i;
              return (
                <div key={cat.name} className="relative group/cat">
                   <button 
                    onClick={() => setActiveDropdown(isActive ? null : i)}
                    className={cn(
                      "flex items-center gap-2 px-5 py-2.5 text-[11px] font-black uppercase tracking-widest italic rounded-xl transition-all",
                      isActive ? "bg-indigo-600/10 dark:bg-zinc-100 text-indigo-600 dark:text-zinc-900 shadow-xl shadow-indigo-500/10" : "text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                    )}
                   >
                     <Icon className="h-4 w-4" />
                     {cat.name}
                     <ChevronDown className={cn("h-3 w-3 transition-transform duration-300", isActive && "rotate-180")} />
                   </button>

                   {isActive && (
                      <div className="absolute top-[120%] left-0 w-64 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-[2rem] p-4 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300 backdrop-blur-3xl">
                         <div className="space-y-1">
                            {cat.links.map((link) => {
                               const LinkIcon = link.icon;
                               return (
                                  <NavLink 
                                    key={link.to} 
                                    to={link.to} 
                                    onClick={() => setActiveDropdown(null)}
                                    className={({ isActive }) => cn(
                                      "flex items-center gap-4 px-4 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest italic transition-all group/item",
                                      isActive ? "bg-indigo-600/10 dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-xl shadow-indigo-500/10" : "text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                                    )}
                                  >
                                     <LinkIcon className="h-4 w-4 shrink-0 opacity-50 group-hover/item:opacity-100 group-hover/item:scale-110 transition-all" />
                                     {link.name}
                                  </NavLink>
                               )
                            })}
                         </div>
                      </div>
                   )}
                </div>
              )
           })}
        </div>
      </div>

      <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="h-10 w-10 flex items-center justify-center rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-indigo-500 transition-all shadow-sm mr-2"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <div className="hidden md:flex flex-col items-end gap-0.5 mr-4 opacity-50 italic">
             <span className="text-[8px] font-black text-zinc-500 uppercase tracking-[0.2em] leading-none">Privacy Manifest</span>
             <span className="text-[10px] font-bold text-emerald-500 leading-none">100% Client-Side</span>
          </div>
          
          <button 
            className="lg:hidden h-12 w-12 flex items-center justify-center rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileOpen && (
        <div className="absolute top-20 left-0 right-0 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-900 p-8 lg:hidden shadow-2xl max-h-[80vh] overflow-y-auto z-[99]">
          <div className="space-y-12">
             <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-900 pb-4">
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic">Global Controls</span>
                <button 
                  onClick={toggleTheme}
                  className="px-4 py-2 flex items-center gap-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 text-[10px] font-black uppercase italic"
                >
                  {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                </button>
             </div>

             {categories.map((cat) => (
                <div key={cat.name} className="space-y-6">
                   <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] flex items-center gap-4 italic after:h-px after:flex-1 after:bg-zinc-100 dark:after:bg-zinc-800">
                      <cat.icon className="h-4 w-4" /> {cat.name}
                   </h4>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {cat.links.map((link) => (
                         <NavLink 
                           key={link.to} 
                           to={link.to} 
                           onClick={() => setIsMobileOpen(false)}
                           className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-indigo-500/30 transition-all group"
                         >
                            <link.icon className="h-4 w-4 text-zinc-400 group-hover:text-indigo-500" />
                            <span className="text-[10px] font-black uppercase text-zinc-600 dark:text-zinc-300 italic tracking-widest">{link.name}</span>
                         </NavLink>
                      ))}
                   </div>
                </div>
             ))}
             <div className="flex gap-4 pt-4">
                <Link to="/about" onClick={() => setIsMobileOpen(false)} className="flex-1 py-4 text-center rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-black font-black text-xs uppercase tracking-widest italic">About</Link>
                <Link to="/contact" onClick={() => setIsMobileOpen(false)} className="flex-1 py-4 text-center rounded-2xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 font-black text-xs uppercase tracking-widest italic">Contact</Link>
             </div>
          </div>
        </div>
      )}
    </nav>
  );
}
