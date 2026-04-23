import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Eraser, Scissors, Type, RefreshCw, Trash2, ListChecks, Sparkles, Wand2, Layers } from "lucide-react";
import { cn } from "../utils/cn";

export function TextCleaner() {
  useSeo("Online Text Cleaner & Formatter - QuickDevToolsHub", "Remove empty lines, excessive spaces, and formatting from raw text instantly. Clean up your data for better readability and processing.");

  const [text, setText] = useState("");

  const clean = (type) => {
    let result = text;
    switch(type) {
      case 'spaces': result = result.replace(/\s+/g, ' ').trim(); break;
      case 'lines': result = result.split('\n').filter(line => line.trim() !== '').join('\n'); break;
      case 'trim': result = result.split('\n').map(line => line.trim()).join('\n'); break;
      case 'upper': result = result.toUpperCase(); break;
      case 'lower': result = result.toLowerCase(); break;
      case 'emojis': result = result.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, ''); break;
      case 'numbers': result = result.replace(/\d+/g, ''); break;
      case 'special': result = result.replace(/[^\w\s\n]/gi, ''); break;
      case 'clear': result = ""; break;
      default: break;
    }
    setText(result);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Eraser className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Text Cleaner & Formatter</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold italic underline decoration-indigo-500/30 decoration-4 transition-all">
            Instantly sanitize and normalize your raw text. Remove clutter, fix spacing, and optimize your content for professional publishing.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,350px] gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-10 shadow-2xl space-y-8 flex flex-col transition-colors">
          <div className="space-y-4 flex-1 flex flex-col">
            <div className="flex justify-between items-center px-1">
               <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2"><Type className="h-4 w-4" /> Content Input</label>
               <div className="flex gap-4">
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic">Words: {text.split(/\s+/).filter(x => x).length}</span>
                  <CopyButton textToCopy={text} variant="outline" className="border-0 bg-transparent text-indigo-500 p-0" />
               </div>
            </div>
            <textarea
              className="flex-1 w-full min-h-[450px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 font-mono text-sm text-zinc-900 dark:text-zinc-300 focus:ring-4 focus:ring-indigo-500/5 outline-none resize-none shadow-inner transition-all leading-relaxed"
              placeholder="Paste messy text here to start the cleaning process..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              spellCheck={false}
            />
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-[3rem] p-8 shadow-inner flex flex-col gap-4 sticky top-6">
              <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-2 italic mb-2 border-b border-zinc-200 dark:border-zinc-900 pb-3 flex items-center gap-2"><Sparkles className="h-4 w-4" /> Transformation Tools</h3>
              
              <button 
                onClick={() => clean('spaces')} 
                className="w-full h-14 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center px-6 gap-4 font-black text-[10px] uppercase tracking-widest text-zinc-500 hover:text-indigo-600 hover:border-indigo-500/20 shadow-sm transition-all active:scale-95"
              >
                 <RefreshCw className="h-4 w-4 shrink-0" /> Remove Extra Spaces
              </button>

              <button 
                onClick={() => clean('lines')} 
                className="w-full h-14 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center px-6 gap-4 font-black text-[10px] uppercase tracking-widest text-zinc-500 hover:text-indigo-600 hover:border-indigo-500/20 shadow-sm transition-all active:scale-95"
              >
                 <Trash2 className="h-4 w-4 shrink-0" /> Delete Empty Lines
              </button>

              <button 
                onClick={() => clean('trim')} 
                className="w-full h-14 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex items-center px-6 gap-4 font-black text-[10px] uppercase tracking-widest text-zinc-500 hover:text-indigo-600 hover:border-indigo-500/20 shadow-sm transition-all active:scale-95"
              >
                 <Scissors className="h-4 w-4 shrink-0" /> Trim Line Ends
              </button>

              <div className="grid grid-cols-2 gap-4">
                 <button 
                   onClick={() => clean('upper')} 
                   className="h-14 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex flex-col items-center justify-center font-black text-[9px] uppercase tracking-widest text-zinc-400 hover:text-indigo-500 transition-all active:scale-95"
                 >
                    UPPERCASE
                 </button>
                 <button 
                   onClick={() => clean('lower')} 
                   className="h-14 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl flex flex-col items-center justify-center font-black text-[9px] uppercase tracking-widest text-zinc-400 hover:text-indigo-500 transition-all active:scale-95"
                 >
                    lowercase
                 </button>
              </div>

              <button 
                onClick={() => clean('clear')} 
                className="w-full h-14 bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 rounded-2xl flex items-center justify-center gap-2 font-black text-[10px] uppercase tracking-widest text-red-500 transition-all active:scale-95 mt-4"
              >
                 <Trash2 className="h-4 w-4" /> Reset Workspace
              </button>
           </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Eraser className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why Clean Text?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   Copying content from PDFs, emails, or legacy documents often introduces "ghost formatting"—hidden line breaks, excessive spaces, and inconsistent indentation. This messy data can break code parsers, ruin social media bios, and make articles look unprofessional. Our Text Cleaner acts as a high-fidelity sanitizer, stripping away the clutter in seconds.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ListChecks className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Normalization Power</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Normalization is the process of bringing data into a consistent format. Whether you need to convert all titles to UPPERCASE for a header or remove empty lines from a CSV-style list, our tool provides specific algorithms to handle large volumes of text without crashing. It's the ultimate prep-tool for data entry and content writing.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Wand2 className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Privacy Standards</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Your sensitive text never leaves your machine. All transformations happen locally in your web browser, ensuring that secrets, emails, or private documents are never transmitted to our servers. We prioritize speed and security by leveraging client-side regex engines for instant, zero-latency results.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Content Hygiene</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Professional writers and SEO specialists understand that "white space" is often a hidden enemy. Search engines like Google favor cleanly structured content. By removing extra spaces and empty line breaks, you simplify the crawl-path for bots and improve the readability score for your human audience. Our "Remove Extra Spaces" tool uses advanced regular expressions to ensure exactly one space remains between words.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Scissors className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Content Tip:</p>
                        "Always trim your lines before importing text into a spreadsheet. Stray spaces at the end of a line can cause VLOOKUP or indexing functions to fail silently."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Client-side Regex ensures instant performance with no latency.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports massive text pastes up to several megabytes.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Type className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant one-click word and character count tracking.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight text-center italic">Text Formatting FAQ: Pro Data Cleaning</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {[
                    { q: "What does 'Trim' actually do?", a: "Trimming removes any white space (spaces or tabs) from the beginning and end of each line, without affecting the content in the middle. This is essential for clean data imports into databases." },
                    { q: "Can I clean large code files?", a: "Yes. Our tool is excellent for removing empty lines from large CSS or JavaScript blocks, making them more compact and easier to scan during manual code reviews." },
                    { q: "Will I lose special characters?", a: "No. Our cleaning algorithms specifically target whitespace and casing. Any special symbols, emojis, or punctuation will be preserved exactly as they are in the source." },
                    { q: "How the Word Count is calculated?", a: "We use a whitespace-delimited regex pattern that counts each cluster of characters as a word, providing an accurate metric for content creators and copywriters." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Data Query {i+1}</h4>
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
