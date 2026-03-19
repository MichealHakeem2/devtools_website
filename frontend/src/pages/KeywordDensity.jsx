import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { Search, BarChart3, Info, Copy, FileText, LayoutList } from "lucide-react";

export function KeywordDensity() {
  useSeo("Free Keyword Density Checker & Analysis", "Analyze the keyword frequency and SEO density of your content. Optimize your text for better search engine rankings with our free analysis tool.");

  const [text, setText] = useState("");
  const [results, setResults] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const analyzeContent = () => {
    if (!text.trim()) return;
    setAnalyzing(true);
    
    setTimeout(() => {
      // Logic for keyword density
      const words = text.toLowerCase()
        .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "")
        .split(/\s+/)
        .filter(w => w.length > 3);
      
      const totalWords = words.length;
      const counts = {};
      words.forEach(w => counts[w] = (counts[w] || 0) + 1);
      
      const sorted = Object.entries(counts)
        .sort((a,b) => b[1] - a[1])
        .slice(0, 15)
        .map(([word, count]) => ({
          word,
          count,
          density: ((count / totalWords) * 100).toFixed(2) + "%"
        }));

      setResults({
        totalWords,
        uniqueWords: Object.keys(counts).length,
        keywords: sorted
      });
      setAnalyzing(false);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black text-white light:text-zinc-900 leading-tight">
          SEO <span className="text-secondary-400">Keyword Density</span> Checker
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Avoid keyword stuffing and optimize your content for Google. Paste your text or URL content to analyze term frequency instantly.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Input */}
        <div className="lg:col-span-12 space-y-4">
           <textarea 
             className="w-full h-64 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-sm text-zinc-300 outline-none focus:ring-2 focus:ring-indigo-500/20"
             placeholder="Paste your article or copy here..."
             value={text}
             onChange={e => setText(e.target.value)}
           />
           <button 
             onClick={analyzeContent}
             disabled={analyzing || !text.trim()}
             className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
           >
             {analyzing ? <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <BarChart3 className="h-5 w-5" />}
             {analyzing ? "Analyzing Density..." : "Analyze Keywords"}
           </button>
        </div>

        {/* Results */}
        {results && (
          <div className="lg:col-span-12 grid md:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="md:col-span-3 space-y-4">
                <SummaryCard title="Total Words" value={results.totalWords} icon={FileText} />
                <SummaryCard title="Unique Terms" value={results.uniqueWords} icon={LayoutList} />
             </div>
             <div className="md:col-span-9 bg-zinc-900/50 rounded-2xl border border-zinc-800 p-8">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-indigo-400" /> Top Keyword Density
                </h3>
                <div className="overflow-x-auto">
                   <table className="w-full text-sm text-left">
                      <thead className="text-zinc-500 uppercase text-[10px] font-black border-b border-zinc-800">
                         <tr>
                            <th className="pb-4">Keyword</th>
                            <th className="pb-4">Count</th>
                            <th className="pb-4">Density</th>
                            <th className="pb-4">Status</th>
                         </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-800/50">
                         {results.keywords.map((k, i) => (
                           <tr key={i} className="group hover:bg-zinc-800/20 transition-colors">
                              <td className="py-4 font-bold text-zinc-300 group-hover:text-indigo-400 transition-colors">{k.word}</td>
                              <td className="py-4 text-zinc-400">{k.count}</td>
                              <td className="py-4 text-zinc-400">{k.density}</td>
                              <td className="py-4">
                                 <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${parseFloat(k.density) > 3 ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                                    {parseFloat(k.density) > 3 ? 'High' : 'Optimal'}
                                 </span>
                              </td>
                           </tr>
                         ))}
                      </tbody>
                   </table>
                </div>
             </div>
          </div>
        )}
      </div>

      {/* SEO Advice */}
      <section className="bg-indigo-600/5 border border-indigo-500/10 p-10 rounded-3xl grid md:grid-cols-2 gap-10">
         <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
               <Info className="h-5 w-5 text-indigo-400" /> SEO Best Practices
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
               Most SEO experts recommend a keyword density of **1% to 2%**. This ensures your content is relevant to search engines without triggering "Keyword Stuffing" penalties.
            </p>
         </div>
         <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
               <Copy className="h-5 w-5 text-indigo-400" /> Usage Instructions
            </h3>
            <ul className="text-xs text-zinc-500 space-y-2 list-disc list-inside">
               <li>Paste your text above.</li>
               <li>Look for "High" density markers.</li>
               <li>Reduce frequency of red-marked terms.</li>
               <li>Ensure your primary keyword is in the top 3.</li>
            </ul>
         </div>
      </section>
    </div>
  );
}

function SummaryCard({ title, value, icon: Icon }) {
   return (
      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex flex-col items-center text-center gap-2">
         <div className="h-10 w-10 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400">
            <Icon className="h-5 w-5" />
         </div>
         <div className="text-2xl font-black">{value}</div>
         <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{title}</div>
      </div>
   );
}
