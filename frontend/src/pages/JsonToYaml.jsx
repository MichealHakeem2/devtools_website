import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { FileCode, ArrowRightLeft, AlertCircle, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Binary, Code2, RefreshCcw, Box } from "lucide-react";
import yaml from "js-yaml";

export function JsonToYaml() {
  useSeo("Free JSON to YAML Converter Online Secure - QuickDevToolsHub", "Convert JSON data to YAML format instantly. Clean, accurate, and secure online transformation with support for nested objects, arrays, and 100% private client-side processing.");

  const [input, setInput] = useState("");

  const getYamlOutput = () => {
    if (!input.trim()) return { output: "", error: null };
    try {
      const parsedJson = JSON.parse(input);
      return { output: yaml.dump(parsedJson, { indent: 2 }), error: null };
    } catch {
      return { output: "", error: "Invalid JSON format. Please check your syntax." };
    }
  };

  const { output, error } = getYamlOutput();

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <FileCode className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">JSON to YAML Converter Online</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Seamlessly transform data structures between web and DevOps formats. Bridge the gap between API payloads and configuration files with zero-error conversion.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-12 shadow-2xl transition-all space-y-8">
        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <div className="flex flex-col space-y-6 h-full">
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Binary className="h-4 w-4" /> Source JSON Character Stream</label>
            <textarea
              className="flex-1 w-full min-h-[450px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[2rem] p-8 font-mono text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-all italic leading-relaxed"
              placeholder='{ 
  "name": "QuickDevToolsHub", 
  "type": "DevOps",
  "tags": ["JSON", "YAML", "DevTools"] 
}'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="flex flex-col space-y-6 h-full relative group">
            <div className="flex justify-between items-center px-1 italic">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2"><Box className="h-4 w-4" /> Optimized YAML Output</label>
              <CopyButton textToCopy={output} variant="outline" className="border-0 shadow-none hover:bg-transparent" disabled={!output} />
            </div>
            <div className="flex-1 w-full bg-zinc-950 border border-zinc-900 rounded-[2.5rem] p-10 font-mono text-sm text-cyan-400 shadow-2xl relative overflow-hidden transition-all italic min-h-[450px]">
                <div className="absolute top-0 right-0 p-8 opacity-5 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[2s] pointer-events-none"><Sparkles className="h-20 w-20 text-indigo-500" /></div>
                <pre className="whitespace-pre-wrap break-all select-all leading-relaxed">
                  <code>{output || "# Prettified YAML will manifest here..."}</code>
                </pre>
            </div>
          </div>
        </div>

        {error && (
            <div className="flex items-center gap-3 text-red-500 text-sm font-black uppercase tracking-tight bg-red-500/5 p-6 rounded-2xl border border-red-500/20 animate-in slide-in-from-top-4 italic">
              <AlertCircle className="h-5 w-5" />
              {error}
            </div>
        )}
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Code2 className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why Convert JSON to YAML?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   While JSON (JavaScript Object Notation) is the dominant format for data transfer across web APIs, YAML (YAML Ain't Markup Language) has become the gold standard for configuration. YAML's cleaner syntax, support for comments, and human-friendly indentation make it ideal for DevOps workflows and orchestration tools.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">DevOps Efficiency</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    In modern infrastructure, **Kubernetes manifests**, **Docker Compose files**, and **GitHub Actions workflows** all rely on YAML. Manually converting complex JSON structures to YAML is error-prone. Our tool automates this process, ensuring that your deeply nested arrays and objects are translated with perfect semantic accuracy.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Zap className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">100% Client-Side Privacy</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Configuration files often contain sensitive metadata, environment variables, or architecture names. At QuickDevToolsHub, we prioritize your data security. All conversion logic is executed **entirely in your local browser instance**. Your data strings never touch our servers, providing absolute confidentiality for your infrastructure code.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Data Transformation</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        The shift toward "Infrastructure as Code" (IaC) has made JSON-YAML interoperability a vital skill for modern developers. While JSON is strict and machine-ready, YAML allows for a more descriptive approach to defining system states. Our converter helps you audit your API responses before committing them to configuration repositories. By providing a clean, indented YAML output, we help teams maintain more readable pull requests and reduce the cognitive load required to manage complex microservices architectures.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Lightbulb className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Architecture Pro-Tip:</p>
                        "When converting large JSON objects, ensure your property names don't contain special characters that require YAML quoting. Use our live output to check for proper string escaping in your target configuration files."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports deeply nested JSON objects and multi-dimensional arrays.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Box className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">High-fidelity translation using the industry-standard js-yaml engine.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><RefreshCcw className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Real-time reactive conversion as you type or paste your JSON source.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">DevOps FAQ: Data Formats</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Is YAML just 'JSON for humans'?", a: "To a degree, yes. YAML is a superset of JSON, meaning any valid JSON is technically valid YAML, but YAML adds features like anchors and block scalars." },
                    { q: "Does YAML support comments?", a: "Yes. This is one of the primary reasons it is preferred for configuration over JSON, which does not officially support comments." },
                    { q: "Are there different versions of YAML?", a: "Yes. YAML 1.2 is the current standard. Our tool uses standard-compliant dumping to ensure broad compatibility with modern DevOps tools." },
                    { q: "Can this tool handle large JSON files?", a: "Absolutely. Our browser-based conversion engine is optimized for high-speed processing of large nested data structures with zero lag." }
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
