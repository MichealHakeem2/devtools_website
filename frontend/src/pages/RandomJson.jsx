import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Dice5, Wand2 } from "lucide-react";

export function RandomJson() {
  useSeo("Online Random JSON Mock Data Generator - QuickDevToolsHub", "Generate random JSON mock data effortlessly. Create sample datasets with names, emails, IDs, and custom fields for API testing and development.");

  const [count, setCount] = useState(5);
  const [output, setOutput] = useState("");

  const generateData = () => {
    const data = Array.from({ length: count }, () => ({
      id: Math.random().toString(36).substr(2, 9),
      name: ["John Doe", "Jane Smith", "Alice Johnson", "Bob Brown", "Charlie Davis"][Math.floor(Math.random() * 5)],
      email: `${Math.random().toString(36).substr(2, 5)}@example.com`,
      active: Math.random() > 0.5,
      role: ["admin", "user", "editor"][Math.floor(Math.random() * 3)],
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString()
    }));
    setOutput(JSON.stringify(data, null, 2));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6 px-4">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Dice5 className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">Random JSON Data Generator</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Instantly create mock JSON datasets for frontend testing. Generated data includes random IDs, names, emails, roles, and status flags.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-8 md:p-10 shadow-2xl transition-colors duration-300">
        <div className="flex flex-col md:flex-row items-end gap-8 pb-10 border-b border-zinc-800 light:border-zinc-200 transition-colors duration-300">
            <div className="space-y-4 w-full md:w-auto flex-1">
                <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest px-1">Number of items ({count})</label>
                <input
                    type="range" min="1" max="50" step="1"
                    className="w-full accent-indigo-500"
                    value={count}
                    onChange={(e) => setCount(parseInt(e.target.value))}
                />
            </div>
            
            <button
                onClick={generateData}
                className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-10 py-4 rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 active:scale-95"
            >
                <Wand2 className="h-5 w-5" /> Generate Mock JSON
            </button>
        </div>

        <div className="pt-10 space-y-4">
           <div className="flex justify-between items-center px-1">
              <span className="text-xs font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest italic">Mock Output Dataset</span>
              <CopyButton textToCopy={output} variant="outline" disabled={!output} />
           </div>
           <pre className="w-full min-h-[400px] bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 font-mono text-sm text-cyan-400 light:text-cyan-700 overflow-x-auto shadow-inner transition-colors duration-300">
             {output || "// Click generate to see mock data..."}
           </pre>
        </div>
      </div>

      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-8 transition-colors duration-300">
        <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900 italic font-serif">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-zinc-950 light:bg-zinc-50 rounded-2xl border border-zinc-900 light:border-zinc-200 transition-colors duration-300">
                <h4 className="font-bold text-zinc-200 light:text-zinc-800 mb-2 underline decoration-indigo-500/30">Why use an online mock generator?</h4>
                <p className="text-zinc-400 light:text-zinc-600 text-xs">Waiting for a real API backend can slow down frontend development. Generating mock datasets allows you to build and test UI components like tables, lists, and charts immediately.</p>
            </div>
            <div className="p-6 bg-zinc-950 light:bg-zinc-50 rounded-2xl border border-zinc-900 light:border-zinc-200 transition-colors duration-300">
                <h4 className="font-bold text-zinc-200 light:text-zinc-800 mb-2 underline decoration-indigo-500/30">Is it secure for real data?</h4>
                <p className="text-zinc-400 light:text-zinc-600 text-xs">This tool generates <strong>completely synthetic data</strong>. It should only be used for development/testing and not for any production workflows involving real user credentials.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
