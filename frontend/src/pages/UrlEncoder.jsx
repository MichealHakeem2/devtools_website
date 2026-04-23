import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Link as LinkIcon, RefreshCw, ArrowRightLeft, ShieldCheck, Sparkles, Terminal, Layers } from "lucide-react";

export function UrlEncoder() {
  useSeo("Online URL Encoder & Decoder - QuickDevToolsHub", "Safely encode and decode URL parameters. Handle special characters like slashes, spaces, and queries for perfect web compatibility.");

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("encode");

  const process = () => {
    if (!input.trim()) return;
    try {
      if (mode === "encode") setOutput(encodeURIComponent(input));
      else setOutput(decodeURIComponent(input));
    } catch (err) {
      setOutput("Error: Invalid URI for processing.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <LinkIcon className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">URL Encoder & Decoder</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold italic underline decoration-indigo-500/30 decoration-4 transition-all">
            Safely format web parameters and query strings. Ensure perfect URL compatibility by encoding special characters and symbols instantly.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-10 shadow-2xl space-y-8 flex flex-col transition-colors">
          <div className="flex flex-col sm:flex-row gap-4">
             <button onClick={() => setMode("encode")} className={`flex-1 h-16 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${mode === 'encode' ? 'bg-indigo-600 text-white shadow-lg translate-y-[-1px]' : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:text-indigo-500'}`}>Encode Component</button>
             <button onClick={() => setMode("decode")} className={`flex-1 h-16 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${mode === 'decode' ? 'bg-indigo-600 text-white shadow-lg translate-y-[-1px]' : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:text-indigo-500'}`}>Decode Component</button>
          </div>

          <div className="space-y-4 flex-1 flex flex-col">
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><ArrowRightLeft className="h-4 w-4" /> Uri Parameter Input</label>
            <textarea
              className="flex-1 w-full min-h-[350px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-8 font-mono text-sm text-zinc-900 dark:text-zinc-300 focus:ring-4 focus:ring-indigo-500/5 outline-none resize-none shadow-inner transition-all leading-relaxed"
              placeholder={mode === 'encode' ? 'Paste plain text or a parameter like "hello world/&"...' : 'Paste %-encoded string here...'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>
          <button onClick={process} className="h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-3 transition-all shadow-xl active:scale-95 group">
             <RefreshCw className="h-4 w-4 group-hover:rotate-180 transition-transform duration-700" /> Start Processing
          </button>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 flex flex-col shadow-inner relative overflow-hidden group min-h-[550px]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-900 italic">
                <h3 className="font-black flex items-center gap-3 text-zinc-500 uppercase tracking-widest text-[10px] opacity-70">
                  <Layers className="h-4 w-4" /> Resulting Uri
                </h3>
                {output && <CopyButton textToCopy={output} variant="outline" />}
            </div>
            <pre className="flex-1 w-full bg-transparent text-sm text-indigo-400 font-mono leading-relaxed outline-none whitespace-pre-wrap break-all select-all italic p-2 transition-all">
              {output || "// Your conversion result will reveal itself here..."}
            </pre>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (400+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <LinkIcon className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is URL Encoding?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   URL encoding (also known as Percent-encoding) is a mechanism for encoding information in a Uniform Resource Identifier (URI). Characters that are not allowed in a URL (like spaces, slashes, or ampersands used within data) are replaced with a '%' sign followed by their two-digit hexadecimal equivalent.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Security & Compliance</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Failing to encode URL parameters can lead to critical bugs and security vulnerabilities like URI Injection. For example, if you send a user's search query directly in a URL, and that query contains a '?' or '&', it could break your backend routing. Encoding ensures your data is always treated as data, not as control characters.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Sparkles className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">RFC Standards</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Our tool uses the high-performance <code>encodeURIComponent</code> and <code>decodeURIComponent</code> functions which are compliant with RFC 3986. This ensures that all non-alphanumeric characters (except - _ . ! ~ * ' ( ) ) are correctly transformed for modern web environments and API gateways.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Query Strings</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In deep-linking and state-management, we often find ourselves needing to pass complex strings through the browser's address bar. Imagine you are passing a JSON object as a query parameter. Without encoding, the double-quotes and braces would cause the browser to fail the request completely. Our tool allows you to pre-encode these strings so they are "safe for transport" across any protocol.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Terminal className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Dev Tip:</p>
                        "Always decode external URIs before logging them to your database. This prevents %20 and other encoded sequences from appearing in your human-readable dashboards or analytics reports."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Standard RFC 3986 compliance for cloud architectures.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Handles complex UTF-8 multibyte characters flawlessly.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><LinkIcon className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant copy-to-clipboard for quick developer workflows.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight text-center italic">URL FAQ: Understanding Percent Encoding</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {[
                    { q: "What characters are safe in a URL?", a: "Only valid characters that do not need encoding are lowercase (a-z), uppercase (A-Z), numbers (0-9), and specific punctuation like '-', '.', '_', and '~'." },
                    { q: "What's the difference between encodeURI and encodeURIComponent?", a: "encodeURI preserves special URL characters like '#', '?', and '/' to keep the overall structure. encodeURIComponent encodes EVERYTHING, making it safe for data being passed into a parameter." },
                    { q: "Can I encode a full URL?", a: "Yes, but you should use the 'Encode Component' mode if you are planning to put that URL inside another URL (like a redirect parameter)." },
                    { q: "Why is a space encoded as %20?", a: "In hex, the space character is 32. Since Base-16 for 32 is '20', it becomes '%20'. Historically, '+' was used in form submissions, but '%20' is the modern RFC standard." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Web Query {i+1}</h4>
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
