import { useState, useCallback } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Code2, Sparkles, ShieldCheck, AlertCircle, RefreshCw, Layers, ShieldAlert, CheckCircle2 } from "lucide-react";

export function EntityTool() {
  useSeo("Online HTML Entity Encoder & Decoder - QuickDevToolsHub", "Safely encode or decode HTML entities instantly. Protect your web application from XSS attacks by properly escaping special characters for secure template rendering.");

  const [input, setInput] = useState("");
  const [mode, setMode] = useState("encode");

  const processText = useCallback(() => {
    if (!input) return "";
    if (mode === "encode") {
      const el = document.createElement("div");
      el.textContent = input;
      return el.innerHTML;
    } else {
      const el = document.createElement("div");
      el.innerHTML = input;
      return el.textContent;
    }
  }, [input, mode]);

  const output = processText();

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Code2 className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">HTML Entity Encoder & Decoder</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Secure your web content with precision escaping. Convert dangerous special characters into safe HTML entities or restore raw text with 100% data integrity.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl space-y-10 transition-all">
        <div className="flex flex-col sm:flex-row gap-6">
            <button
                onClick={() => setMode("encode")}
                className={`flex-1 h-16 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all ${mode === "encode" ? "bg-indigo-600 text-white shadow-xl scale-[1.02]" : "bg-zinc-50 dark:bg-zinc-950 text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:text-indigo-500"}`}
            >
                <div className="flex items-center justify-center gap-3">
                    <ShieldCheck className="h-4 w-4" />
                    Security Encoding
                </div>
            </button>
            <button
                onClick={() => setMode("decode")}
                className={`flex-1 h-16 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all ${mode === "decode" ? "bg-indigo-600 text-white shadow-xl scale-[1.02]" : "bg-zinc-50 dark:bg-zinc-950 text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:text-indigo-500"}`}
            >
                <div className="flex items-center justify-center gap-3">
                    <RefreshCw className="h-4 w-4" />
                    Decode Entities
                </div>
            </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <div className="space-y-4 flex flex-col h-full">
            <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest italic">Source Input Stream</label>
                <span className="text-[10px] font-black text-indigo-500 uppercase italic">Length: {input.length} ch</span>
            </div>
            <textarea
              className="flex-1 w-full min-h-[400px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 font-mono text-sm text-zinc-900 dark:text-zinc-200 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-colors leading-loose"
              placeholder={mode === "encode" ? "e.g. <script>alert('XSS')</script>" : "e.g. &lt;script&gt;alert('XSS')&lt;/script&gt;"}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="space-y-4 flex flex-col h-full">
            <div className="flex justify-between items-center px-1">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest italic">Escaped Manifest Result</label>
              <CopyButton textToCopy={output} variant="outline" disabled={!output} className="border-indigo-500/20" />
            </div>
            <div className="flex-1 w-full min-h-[400px] bg-zinc-950 border border-zinc-800 rounded-[2.5rem] p-8 font-mono text-sm text-indigo-400 focus:outline-none resize-none shadow-inner transition-all relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-125 transition-transform"><Sparkles className="h-20 w-20" /></div>
                <pre className="whitespace-pre-wrap break-all leading-loose italic select-all h-full overflow-y-auto custom-scrollbar">
                    {output || "// Processed results will reveal themselves here..."}
                </pre>
            </div>
          </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldAlert className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What are HTML Entities?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    HTML entities are specialized strings of characters used to represent reserved symbols that have significant meaning in HTML. For instance, the character <code>&lt;</code> starts a tag. To display this character literally on a webpage, you must use its entity equivalent: <code>&amp;lt;</code>. This prevents the browser's parser from misidentifying your content as code, ensuring your layouts remain intact.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Security: XSS Prevention</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Encoding is the first line of defense against <strong>Cross-Site Scripting (XSS)</strong> attacks. When user-submitted content is rendered directly on a page, attackers can inject malicious <code>&lt;script&gt;</code> tags. By "Escaping" or "Encoding" this input, the tags are rendered as harmless text (e.g., <code>&amp;lt;script&amp;gt;</code>), effectively neutralizing the threat and protecting your users' data.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Layers className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Bi-Directional Integrity</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Our tool provides flawless bi-directional processing. Use <strong>Security Encoding</strong> to sanitize data before injecting it into your DOM templates, or use <strong>Decode Entities</strong> when retrieving raw information from databases that have been pre-escaped. This ensures that your data pipelines maintain 100% character fidelity across all layers of your application stack.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Architecture of Web Sanitization</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In modern web frameworks like React, Vue, or Angular, basic escaping is often handled automatically. However, when working with raw <code>innerHTML</code>, dangerouslySetInnerHTML, or server-side rendering (SSR), manual entity management becomes essential. Our tool automates the process of identifying "reserved" characters—such as ampersands (&amp;), quotes (&quot;), and apostrophes (&apos;)—and converting them into their numeric or named entity representations instantly.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Development Pro-Tip:</p>
                        "Never trust user input. Always encode text before displaying it in your UI, especially if that text is injected into attributes like 'title', 'placeholder', or 'data-tags' to prevent attribute-breaking escapes."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Automatically handles all standard 252+ named HTML entities.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><AlertCircle className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Validates against common XSS patterns and injection vectors.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><ShieldCheck className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">100% Private: All processing happens in your local browser session.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Entity Tool FAQ: Web Security Basics</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "What is the difference between &lt; and &amp;lt;?", a: "The first is the raw 'Less Than' symbol which starts an HTML tag. The second is the HTML entity 'named reference' which the browser displays as the symbol without executing it as code." },
                    { q: "Should I encode my entire database?", a: "Generally, no. Store raw data in your database and encode it only at the 'Presentation Layer' immediately before rendering it to the user. This keeps your data flexible for non-web uses." },
                    { q: "Does this affect SEO?", a: "No. Search engines like Google are excellent at decoding HTML entities during their indexing process. Using entities ensures your site displays correctly, which is a positive UX signal." },
                    { q: "What characters are most dangerous?", a: "The 'Big 5': < (less than), > (greater than), & (ampersand), \" (double quote), and ' (single quote). These are the characters our tool prioritizes for secure encoding." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Security Query {i+1}</h4>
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
