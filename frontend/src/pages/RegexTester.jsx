import { useState, useMemo } from "react";
import { useSeo } from "../hooks/useSeo";
import { MousePointer2, Search, CheckCircle, AlertCircle, Info, Code, Palette } from "lucide-react";

export function RegexTester() {
  useSeo("Free Regex Tester & Visualizer Online", "Test and visualize your regular expressions in real-time. Debug your regex patterns with instant highlighting, grouping analysis, and explanation.");

  const [regex, setRegex] = useState("([a-z0-9_.-]+)@([\\da-z.-]+)\\.([a-z.]{2,6})");
  const [flags, setFlags] = useState("g");
  const [testText, setTestText] = useState("john.doe@example.com, test@website.org");
  const { matches, error } = useMemo(() => {
    if (!regex) return { matches: [], error: null };
    try {
      const re = new RegExp(regex, flags);
      const m = [...testText.matchAll(re)];
      return { matches: m, error: null };
    } catch (e) {
      return { matches: [], error: e.message };
    }
  }, [regex, flags, testText]);

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black text-white light:text-zinc-900 leading-tight">
          Visual <span className="text-indigo-400">Regex Tester</span> & Debugger
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Write and test regular expressions in real-time. Our visualizer highlights matches and breaks down complex patterns for you.
        </p>
      </div>

      <div className="space-y-6">
        <div className="grid lg:grid-cols-12 gap-6 bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-8 shadow-2xl">
           <div className="lg:col-span-9 space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-2">Regular Expression</label>
              <div className="flex bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/30 transition-all">
                <div className="p-4 px-6 text-zinc-600 font-mono text-xl border-r border-zinc-800">/</div>
                <input 
                  className="flex-1 bg-transparent p-4 text-zinc-100 font-mono text-xl outline-none"
                  value={regex}
                  onChange={e => setRegex(e.target.value)}
                  placeholder="Insert pattern here..."
                />
                <div className="p-4 px-6 text-zinc-600 font-mono text-xl border-l border-zinc-800">/</div>
                <input 
                  className="w-20 bg-transparent p-4 text-indigo-400 font-mono text-xl outline-none"
                  value={flags}
                  onChange={e => setFlags(e.target.value)}
                  placeholder="flags"
                />
              </div>
              {error && <div className="text-red-400 text-[10px] font-bold mt-1 pl-2">⚠️ Error: {error}</div>}
           </div>

           <div className="lg:col-span-3 space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-2">Stats</label>
              <div className="h-full bg-zinc-950/50 light:bg-zinc-100 p-6 rounded-xl border border-zinc-800 light:border-zinc-200 flex flex-col justify-center gap-1">
                 <div className="text-3xl font-black text-indigo-400">{matches.length}</div>
                 <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Total Matches</div>
              </div>
           </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
           <div className="space-y-4">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-2">Test String</label>
              <textarea 
                 className="w-full h-80 bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 text-sm text-zinc-300 light:text-zinc-800 font-mono leading-relaxed outline-none focus:ring-1 focus:ring-indigo-500/20"
                 placeholder="Paste text here to test the pattern..."
                 value={testText}
                 onChange={e => setTestText(e.target.value)}
              />
           </div>

           <div className="space-y-4">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest pl-2">Match Results</label>
              <div className="h-80 bg-zinc-950 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 overflow-y-auto space-y-4">
                 {matches.map((m, i) => (
                   <div key={i} className="bg-zinc-900 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-4 space-y-2 group shadow-lg shadow-black/20">
                      <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                         <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Match #{i+1}</span>
                         <span className="text-[10px] text-indigo-400 font-mono">index: {m.index}</span>
                      </div>
                      <div className="text-zinc-300 light:text-zinc-800 font-mono text-sm break-all font-bold">"{m[0]}"</div>
                      {m.length > 1 && (
                        <div className="grid gap-2 grid-cols-2 mt-2">
                           {m.slice(1).map((group, gi) => (
                             <div key={gi} className="text-[10px] bg-zinc-950 light:bg-zinc-100 p-2 rounded text-zinc-500 flex flex-col gap-1">
                                <span className="font-bold text-indigo-500 uppercase">Group {gi+1}:</span>
                                <span className="text-zinc-400 font-mono break-all">{group || 'null'}</span>
                             </div>
                           ))}
                        </div>
                      )}
                   </div>
                 ))}
                 {matches.length === 0 && (
                   <div className="h-full flex flex-col items-center justify-center text-zinc-700 gap-4">
                      <Search className="h-10 w-10 opacity-20" />
                      <p className="text-xs uppercase font-black tracking-widest px-10 text-center">No matches found for current pattern and flags.</p>
                   </div>
                 )}
              </div>
           </div>
        </div>
      </div>

      {/* SEO/Education */}
      <section className="bg-zinc-950 border border-zinc-900 rounded-[3rem] p-12 space-y-16">
         <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold border-l-4 border-indigo-400 pl-6 leading-tight">Regex Cheatsheet</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               <SummaryBox icon={Search} label="Anchors" text="^ (Start), $ (End), \b (Boundary)" />
               <SummaryBox icon={CheckCircle} label="Quantifiers" text="* (0+), + (1+), ? (0 or 1), {n} (exact)" />
               <SummaryBox icon={AlertCircle} label="Meta Chars" text=". (Any), \d (Digit), \w (Word), \s (Space)" />
               <SummaryBox icon={Palette} label="Ranges" text="[a-z], [A-Z], [0-9], [^0-9]" />
               <SummaryBox icon={Code} label="Groups" text="( ) (Group), | (OR), [ ] (Set)" />
               <SummaryBox icon={MousePointer2} label="Example" text="/^[a-z]+$/" />
            </div>
         </div>
      </section>
    </div>
  );
}

function SummaryBox({ icon: Icon, label, text }) {
   return (
      <div className="bg-zinc-900 p-6 rounded-2xl space-y-2 border border-zinc-800 group hover:border-indigo-500/30 transition-colors">
         <div className="flex items-center gap-3">
            <Icon className="h-4 w-4 text-indigo-400" />
            <h4 className="text-xs uppercase font-black tracking-widest text-zinc-500">{label}</h4>
         </div>
         <p className="text-sm font-mono text-zinc-300">{text}</p>
      </div>
   );
}
