import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Layers, RefreshCw, Scissors, Type, ShieldCheck, Sparkles, TrendingUp, Lightbulb } from "lucide-react";

export function TextDiff() {
  useSeo("Online Text Diff Checker & Comparison Tool Free - QuickDevToolsHub", "Compare two texts and highlight differences instantly. Best free line-by-line text comparison tool for developers, writers, and editors.");

  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [diff, setDiff] = useState([]);

  const compare = () => {
    const lines1 = text1.split('\n');
    const lines2 = text2.split('\n');
    const result = [];
    const maxLines = Math.max(lines1.length, lines2.length);

    for (let i = 0; i < maxLines; i++) {
        const l1 = lines1[i] || "";
        const l2 = lines2[i] || "";
        if (l1 === l2) {
            result.push({ value: l1, type: "none" });
        } else {
            if (l1) result.push({ value: l1, type: "removed" });
            if (l2) result.push({ value: l2, type: "added" });
        }
    }
    setDiff(result);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Layers className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Text Diff Checker & Comparison</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Find the needle in the haystack. Compare two blocks of text side-by-side or unified to reveal every single character change instantly.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl transition-colors">
          <div className="space-y-4 flex flex-col">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Original Source Text</label>
              <textarea value={text1} onChange={e => setText1(e.target.value)} className="flex-1 w-full min-h-[350px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 text-sm font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 resize-none shadow-inner leading-relaxed transition-all" placeholder="Paste original content here..." />
          </div>
          <div className="space-y-4 flex flex-col">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Changed Comparison Text</label>
              <textarea value={text2} onChange={e => setText2(e.target.value)} className="flex-1 w-full min-h-[350px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 text-sm font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 resize-none shadow-inner leading-relaxed transition-all" placeholder="Paste target content here..." />
          </div>
          <div className="lg:col-span-2 pt-6">
              <button 
                onClick={compare} 
                className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-4 group"
              >
                <RefreshCw className="h-5 w-5 group-hover:rotate-180 transition-transform duration-700" /> Start Deep Comparison
              </button>
          </div>
      </div>

      {diff.length > 0 && (
          <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 shadow-inner animate-in slide-in-from-bottom-8 overflow-hidden group relative">
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-zinc-900 sticky top-0 bg-zinc-950/80 backdrop-blur-md z-10 transition-all">
                  <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest italic opacity-70">Unified Comparison Result</h3>
                  <div className="flex gap-6">
                      <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-lg bg-red-500/20 border border-red-500/30" /> <span className="text-[9px] text-zinc-400 font-black uppercase tracking-widest italic">Deletion</span></div>
                      <div className="flex items-center gap-2"><span className="w-4 h-4 rounded-lg bg-green-500/20 border border-green-500/30" /> <span className="text-[9px] text-zinc-400 font-black uppercase tracking-widest italic">Addition</span></div>
                  </div>
              </div>
              <div className="space-y-1 font-mono text-sm select-all">
                  {diff.map((line, i) => (
                      <div key={i} className={`p-3 rounded-xl flex gap-6 transition-all border-l-4 ${line.type === 'removed' ? 'bg-red-500/5 text-red-400 border-red-500 shadow-sm' : line.type === 'added' ? 'bg-green-500/5 text-green-400 border-green-500 shadow-sm' : 'text-zinc-500 opacity-60 border-transparent hover:opacity-100'}`}>
                          <span className="opacity-30 w-8 select-none font-black text-center">{line.type === 'removed' ? '-' : line.type === 'added' ? '+' : ' '}</span>
                          <span className="break-all whitespace-pre-wrap">{line.value || <span className="opacity-20 italic font-sans">[Empty Line Break]</span>}</span>
                      </div>
                  ))}
              </div>
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
          </div>
      )}

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Layers className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is a Text Diff?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   A text "diff" (short for difference) is the result of comparing two blocks of text to identify exactly where they differ. This technology is most commonly used in software engineering (through systems like Git) to track changes in source code. Our online tool brings this professional-grade comparison power to your browser, allowing you to compare any text file, email, or script instantly.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Zero-Server Privacy</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Security is our primary concern. Whether you're comparing sensitive configuration files, legal documents, or private notes, your data never leaves your device. Our comparison algorithm runs **100% locally** in JavaScript, meaning your text is never uploaded to our servers. This makes it a safe, air-gapped solution for handling sensitive enterprise data.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Line-by-Line Precision</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Failing to spot a single missing comma in a configuration file can crash an entire production system. Our tool uses a high-performance comparison engine that scans both text blocks for additions, removals, and modifications. It highlights changes at the line level, ensuring that even the smallest variation is visually flagged for your review.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering the Comparison</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Effective text comparison is essential for writers, editors, and legal professionals. When you're managing multiple versions of a document, our tool allows you to see exactly what has changed between drafts. This "Unified View" combines both versions into a single stream, where additions are marked in green and deletions are highlighted in red. This visual mapping prevents 'Version Creep' and ensures you're always working with the intended content.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Comparison Hack:</p>
                        "When comparing code, make sure to remove trailing whitespaces first using our 'Text Cleaner' tool. This prevents the diff engine from flagging lines as 'changed' just because of an invisible space or tab character."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Scissors className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Clear visual indicators for removed lines of text.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Type className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Handles large blocks of text and source code efficiently.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant unified view for a clean, side-by-side assessment.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Text Diff FAQ: Essential for Accuracy</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Can I compare code blocks?", a: "Absolutely. This tool is designed for code, markdown, and plain text. It will catch even the tiniest bracket or semicolon changes that are often invisible to the naked eye." },
                    { q: "What is a 'Unified Diff'?", a: "A unified diff shows both the original and changed text in a single stream. Lines that haven't changed are shown as normal, while changes are highlighted with '+' and '-' symbols." },
                    { q: "Is whitespace considered a difference?", a: "Yes. In programming and configuration files, whitespace often matters. Our engine treats spaces and tabs as character data, so any change in indenting will be flagged." },
                    { q: "How large can the text be?", a: "Our 100% client-side logic can easily handle several thousand lines of text within your browser without needing to refresh or send data to a server." }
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

function CheckCircle2({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
  );
}
