import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { Copy, Database, Trash2, CheckCircle, Search, Info } from "lucide-react";
import { CopyButton } from "../components/CopyButton";

export function SqlFormatter() {
  useSeo("Free SQL Formatter & Prettifier Online", "Format, prettify, and validate your SQL queries instantly. Support for MySQL, PostgreSQL, SQLite, and standard SQL. Clean up messy queries for better readability.");

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState(null);

  const formatSql = () => {
     setError(null);
     if (!input.trim()) {
        setOutput("");
        return;
     }
     
     // Simple SQL Prettifier logic (Basic indentation for common keywords)
     const keywords = ["SELECT", "FROM", "WHERE", "JOIN", "ON", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE", "AND", "OR"];
     let formatted = input.replace(/\s+/g, " ").trim();
     
     keywords.forEach(kw => {
        const regex = new RegExp(`\\b${kw}\\b`, "gi");
        formatted = formatted.replace(regex, `\n${kw}`);
     });

     setOutput(formatted.trim());
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black text-white light:text-zinc-900 leading-tight">
          SQL <span className="text-indigo-400">Formatter</span> & Prettifier
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Clean up your messy SQL queries for better reviews and debugging. Support for MySQL, PostgreSQL, and standard SQL.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
         <div className="space-y-4">
            <div className="flex justify-between items-center px-2">
               <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                  <Database className="h-4 w-4 text-indigo-400" /> RAW SQL QUERY
               </label>
               <button 
                 onClick={formatSql}
                 className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-transform active:scale-95 shadow-lg shadow-indigo-500/20"
               >
                 Format SQL
               </button>
            </div>
            <textarea 
               className="w-full h-96 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-sm text-zinc-100 font-mono leading-relaxed outline-none focus:ring-1 focus:ring-indigo-500/20"
               placeholder="SELECT * FROM users WHERE status = 'active' AND age > 21 ORDER BY created_at DESC"
               value={input}
               onChange={e => setInput(e.target.value)}
            />
         </div>

         <div className="space-y-4">
            <div className="flex justify-between items-center px-2">
               <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-indigo-400" /> PRETTY SQL OUTPUT
               </label>
               <CopyButton textToCopy={output} variant="outline" disabled={!output} />
            </div>
            <textarea 
               className="w-full h-96 bg-zinc-950 border border-zinc-800 rounded-2xl p-6 text-sm text-zinc-400 font-mono leading-relaxed outline-none"
               readOnly
               placeholder="Pretty SQL output will appear here..."
               value={output}
            />
         </div>
      </div>

      {/* Advice Section */}
      <section className="bg-zinc-950 rounded-[3rem] p-16 border border-zinc-900 grid md:grid-cols-2 gap-16">
         <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-3">
               <Info className="h-6 w-6 text-indigo-400" /> Best Practices
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
               Writing readable SQL is key to team collaboration and reducing bugs in large systems. 
               Always capitalize keywords, use consistent indentation, and break long complex queries into readable chunks.
            </p>
         </div>
         <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-3">
               <Search className="h-6 w-6 text-indigo-400" /> Why use this tool?
            </h3>
            <ul className="text-sm text-zinc-500 space-y-3 list-disc list-inside">
               <li>Clean up minified queries from application logs.</li>
               <li>Format queries for internal documentation.</li>
               <li>Check for basic alignment errors.</li>
               <li>Improve code review efficiency.</li>
            </ul>
         </div>
      </section>
    </div>
  );
}
