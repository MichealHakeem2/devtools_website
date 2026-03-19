import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Code2, ArrowRightLeft } from "lucide-react";

export function EntityTool() {
  useSeo("Online HTML Entity Encoder & Decoder - QuickDevToolsHub", "Safely encode or decode HTML entities. Handle special characters for web templates and data attributes securely.");

  const [input, setInput] = useState("");
  const [mode, setMode] = useState("encode");

  const processText = () => {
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
  };

  const output = processText();

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6 px-4">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Code2 className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">HTML Entity Encoder & Decoder</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Easily encode special characters like <code>&lt;</code>, <code>&gt;</code>, <code>&amp;</code> for secure HTML rendering, or decode entities back to plain text.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-6 md:p-10 shadow-xl space-y-8 transition-colors duration-300">
        <div className="flex flex-col sm:flex-row gap-4">
            <button
                onClick={() => setMode("encode")}
                className={`px-8 py-3 rounded-xl font-bold transition-all ${mode === "encode" ? "bg-indigo-600 text-white shadow-lg" : "bg-zinc-950 light:bg-zinc-200 text-zinc-500 light:text-zinc-600 hover:text-zinc-100 dark:hover:bg-zinc-800"}`}
            >
                Encode Entities
            </button>
            <button
                onClick={() => setMode("decode")}
                className={`px-8 py-3 rounded-xl font-bold transition-all ${mode === "decode" ? "bg-indigo-600 text-white shadow-lg" : "bg-zinc-950 light:bg-zinc-200 text-zinc-500 light:text-zinc-600 hover:text-zinc-100 dark:hover:bg-zinc-800"}`}
            >
                Decode Entities
            </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="space-y-4 flex flex-col h-full">
            <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest px-1">Source Text</label>
            <textarea
              className="flex-1 w-full min-h-[300px] bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 font-mono text-sm text-zinc-200 light:text-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner"
              placeholder={mode === "encode" ? "<div>Hello & Welcome</div>" : "&lt;div&gt;Hello &amp; Welcome&lt;/div&gt;"}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="space-y-4 flex flex-col h-full">
            <div className="flex justify-between items-center text-sm px-1">
              <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Result</label>
              <CopyButton textToCopy={output} variant="outline" disabled={!output} />
            </div>
            <textarea
              className="flex-1 w-full min-h-[300px] bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 font-mono text-sm text-zinc-100 light:text-zinc-900 focus:outline-none resize-none shadow-inner transition-colors duration-300"
              readOnly
              value={output}
              placeholder="Output will appear here..."
            />
          </div>
        </div>
      </div>

      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">What are HTML Entities?</h2>
          <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">
            HTML Entities are strings used in HTML to represent reserved characters or characters that are not present in your keyboard's character set. For security, characters like <code>&lt;</code> and <code>&gt;</code> should be encoded when displaying user-generated data to avoid <strong>XSS (Cross-Site Scripting)</strong> attacks.
          </p>
        </section>
      </div>
    </div>
  );
}
