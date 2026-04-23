import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Binary, ArrowRightLeft, ShieldCheck, Sparkles, Terminal, Layers, RefreshCw, CheckCircle2, ShieldAlert } from "lucide-react";

export function Base64Tool() {
  useSeo("Base64 Encode Decode Online Free - QuickDevToolsHub", "Safely encode or decode strings to Base64 format instantly. Securely handle binary-to-text data, images, and configuration strings for web development with 100% privacy.");

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("encode");

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setOutput(reader.result);
      setInput(`[File: ${file.name}]`);
    };
    reader.readAsDataURL(file);
  };

  const process = () => {
    if (!input.trim() || input.startsWith("[File:")) return;
    try {
      if (mode === "encode") setOutput(btoa(input));
      else {
        const cleanStr = input.includes(',') ? input.split(',')[1] : input;
        setOutput(atob(cleanStr));
      }
    } catch {
      setOutput("Error: Invalid input for processing. Ensure your data is a valid Base64 string.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Binary className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Base64 Converter Online</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all underline-offset-4">
            Bridge the gap between binary data and text. Safely encode strings into Base64 or decode them back with 100% integrity for web development and secure data handling.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl space-y-8 flex flex-col transition-colors">
          <div className="flex flex-col sm:flex-row gap-6">
             <button 
                onClick={() => setMode("encode")} 
                className={`flex-1 h-16 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all ${mode === 'encode' ? 'bg-indigo-600 text-white shadow-xl scale-[1.02]' : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:text-indigo-500'}`}
             >
                <div className="flex items-center justify-center gap-3">
                    <ShieldCheck className="h-4 w-4" />
                    Security Encoding
                </div>
             </button>
             <button 
                onClick={() => setMode("decode")} 
                className={`flex-1 h-16 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all ${mode === 'decode' ? 'bg-indigo-600 text-white shadow-xl scale-[1.02]' : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:text-indigo-500'}`}
             >
                <div className="flex items-center justify-center gap-3">
                    <RefreshCw className="h-4 w-4" />
                    Decode Base64
                </div>
             </button>
          </div>

          <div className="space-y-4 flex-1 flex flex-col">
            <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2 transition-colors hover:text-indigo-500"><ArrowRightLeft className="h-4 w-4" /> Source Input Stream</label>
                <div className="flex gap-4">
                   <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest hover:text-indigo-500 transition-colors cursor-pointer">
                      Upload File
                      <input type="file" className="hidden" onChange={handleFileChange} />
                   </label>
                   <button onClick={() => { setInput(""); setOutput(""); }} className="text-[10px] font-black text-rose-500 uppercase tracking-widest transition-colors">Clear</button>
                </div>
            </div>
            <textarea
              className="flex-1 w-full min-h-[350px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 font-mono text-sm text-zinc-900 dark:text-zinc-300 focus:ring-4 focus:ring-indigo-500/5 outline-none resize-none shadow-inner transition-all leading-loose italic"
              placeholder={mode === 'encode' ? 'e.g. Secret Key A1-Z9...' : 'e.g. U2VjcmV0IEtleSBBMS1aOQ==...'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>
          <button 
            onClick={process} 
            className="h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-4 transition-all shadow-2xl active:scale-95 group overflow-hidden relative"
          >
             <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>
             <RefreshCw className="h-5 w-5 group-hover:rotate-180 transition-transform duration-700" /> 
             Synthesize Result
          </button>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 flex flex-col shadow-inner relative overflow-hidden group min-h-[550px]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-900 italic">
                <h3 className="font-black flex items-center gap-3 text-zinc-500 uppercase tracking-widest text-[10px] opacity-70">
                  <Layers className="h-4 w-4" /> Manifest Result
                </h3>
                {output && <CopyButton textToCopy={output} variant="outline" className="border-zinc-800" />}
            </div>
            <pre className="flex-1 w-full bg-transparent text-sm text-indigo-400 font-mono leading-loose outline-none whitespace-pre-wrap break-all select-all italic p-2 transition-all">
              {output || "// Your synthesized conversion will materialize here..."}
            </pre>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <Binary className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is Base64?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   Base64 is a binary-to-text encoding scheme that represents binary data in an American Standard Code for Information Interchange (ASCII) string format. It is specifically designed to allow binary data—which can contain non-printable characters or "dangerous" symbols in certain contexts—to be transmitted safely over protocols that are strictly text-based.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <ShieldAlert className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why is it Critical?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    In modern web development, Base64 is the primary method for embedding small images or icons directly into CSS or HTML as "Data URIs." This reduces the number of separate HTTP requests required to load a page, directly improving your <strong>Core Web Vitals</strong> score and overall page speed performance for SEO.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Secure Privacy Node</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Our tool provides absolute data integrity. All Base64 encoding and decoding logic runs **100% locally in your browser session**. Your sensitive project IDs, configuration strings, or binary blobs never leave your device, ensuring that your development workflow remains secure from third-party interception.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700 hover:bg-white dark:hover:bg-zinc-900">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic transition-all group-hover:decoration-indigo-500">The Architecture of Encoding</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Understanding Base64 is essential for full-stack engineering. It works by dividing your data into 6-bit increments, which are then mapped to a 64-character set (A-Z, a-z, 0-9, +, /). Because 6 bits can represent 64 possible values, any binary data can be represented using only these web-safe characters. This is why Base64 strings are often roughly 33% larger than their original binary counterparts—a trade-off made for absolute transmission safety.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Terminal className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Architecture Pro-Tip:</p>
                        "When using Base64 for images in HTML, use the <code>data:image/png;base64,[data]</code> format. This is particularly useful for 'lazy-loading' placeholders, where a tiny, blurry version of an image is encoded directly into the source code to provide an instant visual anchor."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports standard RFC 2045 and RFC 4648 encoding protocols.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Bi-directional processing for both text and binary-to-text data-URIs.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Sparkles className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Optimized for high-performance handling of large configuration buffers.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight text-center italic transition-all group-hover:text-indigo-500">Base64 FAQ: Secure Your Data Streams</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {[
                    { q: "Is Base64 the same as Encryption?", a: "No. Encoding (Base64) is a reversible translation for safe transmission. Encryption is a cryptographic process intended to keep data secret from unauthorized parties." },
                    { q: "What does 'atob' and 'btoa' stand for?", a: "These are the standard JavaScript functions for Base64. 'atob' stands for 'ASCII to Binary' (Decoding) and 'btoa' stands for 'Binary to ASCII' (Encoding)." },
                    { q: "Can I encode my entire website in Base64?", a: "While technically possible, it's a poor practice. Base64 increases file size by 33%, which would drastically slow down your site's load time for users." },
                    { q: "Is it safe for passwords?", a: "Never store passwords in Base64 alone. Always use a proper hashing algorithm like Bcrypt or Argon2. Base64 can be decoded instantly by anyone." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Protocol Query {i+1}</h4>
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
