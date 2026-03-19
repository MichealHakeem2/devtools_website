import { Link } from "react-router-dom";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-800 light:border-zinc-200 bg-zinc-950/50 light:bg-zinc-50/50 py-8 mt-auto transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-4 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6 transition-all">
        <div className="text-zinc-400 light:text-zinc-600 text-sm">
          &copy; {currentYear} NQSuki. All rights reserved.
        </div>
        <div className="flex items-center gap-6 text-sm text-zinc-500 light:text-zinc-400">
          <Link to="/" className="hover:text-zinc-300 light:hover:text-zinc-900 transition-colors">Home</Link>
          <Link to="/tools/json-formatter" className="hover:text-zinc-300 light:hover:text-zinc-900 transition-colors">JSON Formatter</Link>
          <Link to="/tools/base64-converter" className="hover:text-zinc-300 light:hover:text-zinc-900 transition-colors">Base64 Converter</Link>
        </div>
      </div>
    </footer>
  );
}
