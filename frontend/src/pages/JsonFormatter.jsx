import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Braces, Code2, ShieldCheck, Sparkles, Terminal, Layers, RefreshCw, CheckCircle2, AlertCircle, ShieldAlert } from "lucide-react";

export function JsonFormatter() {
  useSeo("JSON Formatter Online Free & Validator - QuickDevToolsHub", "Format, prettify, and validate your JSON data instantly. Our tool provides a clean tree view, identifies syntax errors, and optimizes JSON for readability and performance.");

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [tabSize, setTabSize] = useState(2);

  const loadSample = () => {
    const sample = {
      project: "QuickDevToolsHub",
      version: "2.0.0",
      engine: { type: "client-side", privacy: "absolute" },
      tags: ["developer", "tools", "free"]
    };
    const json = JSON.stringify(sample, null, tabSize);
    setInput(json);
    setOutput(json);
    setError("");
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    setError("");
  };

  const downloadJson = () => {
    if (!output) return;
    const blob = new Blob([output], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `manifest_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatJson = () => {
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, tabSize));
      setError("");
    } catch (err) {
      setError(err.message);
      setOutput("");
    }
  };

  const minifyJson = () => {
    if (!input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
    } catch (err) {
      setError(err.message);
      setOutput("");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Braces className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">JSON Formatter & Validator</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all underline-offset-4">
            Transform raw data into human-readable clarity. Beautify, validate, and minify your JSON instantly with 100% privacy and syntax error detection.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl space-y-8 flex flex-col transition-colors">
          <div className="space-y-4 flex-1 flex flex-col">
            <div className="flex justify-between items-center px-1">
               <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2 transition-colors hover:text-indigo-500"><Code2 className="h-4 w-4" /> Raw Input Stream</label>
               <div className="flex gap-2">
                  <button onClick={loadSample} className="px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-indigo-500 hover:border-indigo-500/20 transition-all">Sample</button>
                  <button onClick={clearAll} className="px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-rose-500 hover:border-rose-500/20 transition-all">Clear</button>
               </div>
            </div>
            <textarea
              className="flex-1 w-full min-h-[400px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-8 font-mono text-sm text-zinc-900 dark:text-zinc-300 focus:ring-4 focus:ring-indigo-500/5 outline-none resize-none shadow-inner transition-all leading-relaxed italic"
              placeholder='{ "key": "value" }'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <button onClick={formatJson} className="h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-4 transition-all shadow-xl active:scale-95 group overflow-hidden relative">
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" /> 
                Beautify JSON
            </button>
            <button onClick={minifyJson} className="h-16 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-indigo-500 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-4 transition-all shadow-sm active:scale-95 group">
                <Terminal className="h-5 w-5 group-hover:translate-x-1 transition-transform" /> 
                Minify Logic
            </button>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 flex flex-col shadow-inner relative overflow-hidden group min-h-[600px]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-900 italic">
                <h3 className="font-black flex items-center gap-3 text-zinc-500 uppercase tracking-widest text-[10px] opacity-70">
                  <Layers className="h-4 w-4" /> Manifest Result
                </h3>
                <div className="flex gap-4">
                  {output && <button onClick={downloadJson} className="text-[10px] font-black text-zinc-500 uppercase tracking-widest hover:text-indigo-500 transition-colors">Download</button>}
                  {output && <CopyButton textToCopy={output} variant="outline" className="border-zinc-800" />}
                </div>
            </div>
            
            {error ? (
               <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in slide-in-from-top-4">
                  <div className="h-20 w-20 bg-red-500/10 rounded-full flex items-center justify-center border border-red-500/20 shadow-sm animate-pulse">
                     <AlertCircle className="h-10 w-10 text-red-500" />
                  </div>
                  <div className="space-y-2">
                     <h4 className="text-red-500 font-black uppercase tracking-tighter text-xl italic underline decoration-red-500/20 underline-offset-8 decoration-4">Syntax Error Detected</h4>
                     <p className="text-zinc-500 font-mono text-xs max-w-xs leading-loose italic">{error}</p>
                  </div>
               </div>
            ) : (
               <pre className="flex-1 w-full bg-transparent text-sm text-indigo-400 font-mono leading-loose outline-none whitespace-pre overflow-x-auto select-all italic p-2 transition-all">
                  {output || "// Prettified manifest will reveal itself here..."}
               </pre>
            )}
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <Braces className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is JSON?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   JSON (JavaScript Object Notation) is the lightweight, language-independent data-interchange format that powers the modern web. It is essentially a collection of name-value pairs, making it incredibly easy for humans to read and machines to parse. However, unformatted JSON can become a "wall of text" that's impossible to debug manually.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why Prettify Your Data?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Working with minified API responses (common in production environments) is extremely difficult for developers. Prettifying your JSON adds white space, indentation (tab size 2 or 4), and new lines, allowing you to instantly visualize nested structures, identify missing commas, and confirm data integrity.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <ShieldAlert className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Validation & Error Hunting</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Our tool doesn't just format; it validates. If the parser finds an error, we provide an explicit error message pinpointing the issue. Whether it's a trailing comma, an unclosed brace, or a missing quote, you can fix your syntax in real-time and ensure your API calls never fail due to malformed payloads.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700 hover:bg-white dark:hover:bg-zinc-900">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic transition-all group-hover:decoration-indigo-500">Optimizing API Responses</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In a production environment, bandwidth is money. Using our <strong>Minify</strong> feature, you can remove all white spaces and new lines from your JSON strings. This significantly reduces the payload size, resulting in faster data transfers between your backend servers and frontend clients.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Terminal className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Architecture Pro-Tip:</p>
                        "Always minify your JSON before sending it as an API response header or storing it in indexedDB. Small savings in bytes add up to massive performance gains at scale, especially on mobile networks."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports RFC 8259 compliance for strict industry data standards.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Deep recursive formatting for complex nested and multidimensional objects.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Sparkles className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant one-click copy-to-clipboard for rapid developer iteration.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight text-center italic transition-all group-hover:text-indigo-500">JSON FAQ: Mastering Data Structures</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {[
                    { q: "Is this tool secure?", a: "Extremely. Your data never leaves your browser. All formatting happens client-side, ensuring that sensitive configuration files or API keys remain private." },
                    { q: "Can I format massive JSON files?", a: "Our engine handles large datasets up to several megabytes with high-performance results. For extreme cases, we recommend using 'jq' for stability." },
                    { q: "What's the difference between 2 and 4 space tabs?", a: "It's purely aesthetic. 2-space indentation is standard in modern JavaScript, while 4-space is common in Java or older C-based environments." },
                    { q: "What causes syntax errors?", a: "Most commonly: missing quotes around keys, trailing commas in the final entry, or using single quotes instead of double quotes which JSON strictly forbids." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Developer Query {i+1}</h4>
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
