import { useState, useMemo } from "react";
import { useSeo } from "../hooks/useSeo";
import { MousePointer2, Search, CheckCircle2, AlertCircle, Info, Code, Palette, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Binary, Code2, RefreshCcw, Target, SearchCode } from "lucide-react";

export function RegexTester() {
  useSeo("Free Regex Tester & Visualizer Online - QuickDevToolsHub", "Test and visualize your regular expressions in real-time. Debug your regex patterns with instant highlighting, grouping analysis, and comprehensive explanation using our pro-grade editor.");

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
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <SearchCode className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Regex Tester & Visualizer</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Audit your pattern matching logic with high-precision debugging. Test complex regular expressions against target strings with nested group analysis and real-time validation.
          </p>
        </div>
      </div>

      <div className="space-y-10">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-12 shadow-2xl transition-all space-y-8 group/editor">
            <div className="grid lg:grid-cols-12 gap-10 items-end">
               <div className="lg:col-span-9 space-y-4">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Code2 className="h-4 w-4" /> Regular Expression Pattern</label>
                  <div className="flex bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[2rem] overflow-hidden focus-within:ring-4 focus-within:ring-indigo-500/5 transition-all shadow-inner italic">
                    <div className="p-6 px-10 text-zinc-400 font-mono text-3xl border-r border-zinc-100 dark:border-zinc-800 opacity-60">/</div>
                    <input 
                      className="flex-1 bg-transparent p-6 text-indigo-600 dark:text-indigo-400 font-mono text-xl outline-none"
                      value={regex}
                      onChange={e => setRegex(e.target.value)}
                      placeholder="Insert pattern here..."
                    />
                    <div className="p-6 px-10 text-zinc-400 font-mono text-3xl border-l border-zinc-100 dark:border-zinc-800 opacity-60">/</div>
                    <input 
                      className="w-24 bg-transparent p-6 text-cyan-400 font-mono text-xl outline-none text-center"
                      value={flags}
                      onChange={e => setFlags(e.target.value)}
                      placeholder="flags"
                    />
                  </div>
                  {error && <div className="text-red-500 text-[10px] font-black uppercase tracking-tight mt-1 px-4 italic animate-pulse">⚠️ Syntactic Error: {error}</div>}
               </div>

               <div className="lg:col-span-3 space-y-4">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Target className="h-4 w-4" /> Audit Metrics</label>
                  <div className="bg-zinc-950 border border-zinc-900 p-8 rounded-[2rem] flex flex-col justify-center gap-1 shadow-2xl relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[2s] pointer-events-none"><Sparkles className="h-10 w-10 text-indigo-500" /></div>
                     <div className="text-5xl font-black text-indigo-500 italic tracking-tighter transition-all group-hover:scale-110">{matches.length}</div>
                     <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest italic mt-2">Captured Matches</div>
                  </div>
               </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-10">
               <div className="space-y-6">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Layers className="h-4 w-4" /> Target Text String</label>
                  <textarea 
                     className="w-full h-96 bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] p-8 text-sm text-zinc-900 dark:text-zinc-100 font-mono leading-relaxed outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-all italic"
                     placeholder="Paste corpus here to dry-run the pattern matching algorithm..."
                     value={testText}
                     onChange={e => setTestText(e.target.value)}
                  />
               </div>

               <div className="space-y-6">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Search className="h-4 w-4" /> Match Structural Breakdown</label>
                  <div className="h-96 bg-zinc-950 border border-zinc-900 rounded-[2.5rem] p-8 overflow-y-auto space-y-6 custom-scrollbar shadow-2xl relative group">
                     {matches.map((m, i) => (
                       <div key={i} className="bg-white/5 border border-white/10 rounded-[2rem] p-6 space-y-4 group/item hover:bg-white/10 transition-all shadow-xl">
                          <div className="flex justify-between items-center border-b border-white/5 pb-4">
                             <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest italic group-hover/item:text-indigo-400 transition-colors">Capture Set #{i+1}</span>
                             <span className="text-[10px] text-cyan-400 font-mono italic px-3 py-1 bg-cyan-400/5 rounded-full border border-cyan-400/10">index: {m.index}</span>
                          </div>
                          <div className="text-zinc-100 font-mono text-sm break-all font-black italic bg-black/40 p-4 rounded-xl shadow-inner border border-white/5 transition-all group-hover/item:scale-[1.02]">"{m[0]}"</div>
                          {m.length > 1 && (
                            <div className="grid gap-4 grid-cols-2 mt-4">
                               {m.slice(1).map((group, gi) => (
                                 <div key={gi} className="text-[10px] bg-black/40 p-4 rounded-2xl text-zinc-500 flex flex-col gap-2 border border-white/5 shadow-sm">
                                    <span className="font-black text-indigo-500 uppercase tracking-widest italic">Capturing Group {gi+1}:</span>
                                    <span className="text-zinc-400 font-mono break-all italic">{group || 'null'}</span>
                                 </div>
                               ))}
                            </div>
                          )}
                       </div>
                     ))}
                     {matches.length === 0 && (
                       <div className="h-full flex flex-col items-center justify-center text-zinc-700 gap-6 opacity-40">
                          <RefreshCcw className="h-12 w-12 animate-spin-slow" />
                          <p className="text-[10px] uppercase font-black tracking-widest px-12 text-center italic leading-relaxed">System awaiting valid pattern match manifest.</p>
                       </div>
                     )}
                  </div>
               </div>
            </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <SearchCode className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is Regex?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   A Regular Expression (Regex) is a sequence of characters that forms a search pattern. When you search for data in a text, you can use this search pattern to describe what you are looking for. It is the gold standard for pattern matching across all major programming languages including JavaScript, Python, PHP, and Java.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Impact on Data Integrity</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Regex is primarily used for string validation (e.g., verifying email formats or password complexity) and data scraping. Poorly written regex can lead to "ReDoS" (Regular Expression Denial of Service) or incorrect data processing. Testing your patterns against diverse datasets is essential for engineering robust software systems.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Zap className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">100% Client-Side Privacy</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Privacy is paramount. Often, regex patterns are tested against sensitive logs or proprietary data. Our Regex Tester runs 100% locally in your browser session. Your search patterns and test strings are **never uploaded to our servers**, providing absolute confidentiality for your intellectual property and data auditing.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Pattern Architecture</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In the landscape of modern data processing, regular expressions are the most powerful tool for manipulating strings at scale. Our Regex Visualizer helps you break down complex patterns into logical components. By auditing your "Capturing Groups," you can verify exactly how your application will extract metadata from raw text. Whether you're a DevOps engineer parsing server logs, a backend developer validating user registration forms, or a data scientist cleaning unstructured corpora, mastering regex is a non-negotiable skill for high-performance software engineering. Our tool provides real-time feedback, ensuring that your logic is perfect before you commit a single line of code to production.
                    </p>
                    <div className="p-10 bg-white dark:bg-zinc-900 rounded-[3rem] border border-zinc-200 dark:border-zinc-800 shadow-xl relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Lightbulb className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Architecture Pro-Tip:</p>
                        "Avoid 'Catastrophic Backtracking' by making your patterns as specific as possible. Instead of using generic '.*' wildcards, use character classes like '\d+' or '[a-f0-9]' to ensure your matching logic remains performant under high load."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Visualize matches, indices, and captured groups for pattern auditing.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports global (g), case-insensitive (i), and multi-line (m) flags.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><RefreshCcw className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant JavaScript regex engine execution with zero-latency preview.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Regex FAQ: Pattern Metadata</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "What is 'g' flag?", a: "The 'global' flag ensures that the regex engine continues to search for matches after the first one is found, returning an array of all occurrences." },
                    { q: "Is JavaScript regex different from Python?", a: "Mostly no. Most modern languages follow PCRE standards, though small syntactic differences exist in group naming and lookbehind support." },
                    { q: "How do I match any digit?", a: "Use the character class '\\d'. To match any non-digit, use the uppercase version '\\D'." },
                    { q: "What are capturing groups?", a: "Parts of the pattern enclosed in parentheses '( )' that allow you to extract specific substrings from the overall match." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Technical Query {i+1}</h4>
                        <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 tracking-tight leading-tight italic transition-all group-hover:translate-x-1">{item.q}</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed italic">{item.a}</p>
                    </div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
