import { useState, useCallback, useEffect } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Hash, RefreshCw, History } from "lucide-react";

export function UuidGenerator() {
  useSeo("UUID v4 Generator Online - QuickDevToolsHub", "Generate highly secure, universally unique identifiers (UUID version 4) free and instantly. Used for databases, keys, and unique IDs.");

  const [uuid, setUuid] = useState("");
  const [history, setHistory] = useState([]);

  const generateUuid = useCallback(() => {
    // Generate standard UUID v4
    const newUuid = crypto.randomUUID();
    setUuid(newUuid);
    setHistory((prev) => [newUuid, ...prev].slice(0, 10)); // Keep last 10
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    generateUuid();
  }, [generateUuid]);

  return (
    <div className="max-w-3xl mx-auto space-y-12 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-8 border-b border-zinc-900/50">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Hash className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100">Free UUID String Generator</h1>
          <p className="text-zinc-400 max-w-xl leading-relaxed text-sm md:text-base">
            Generate highly secure, universally unique identifiers (UUID version 4) free and instantly. Perfect for generating unique primary keys for databases, random hash generation, or user sessions. Runs natively inside your browser. No strings attached.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-10 shadow-xl space-y-8">
        <div className="text-center space-y-6">
          <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-8 flex flex-col items-center justify-center min-h-[10rem] shadow-inner transition-colors hover:border-indigo-500/30">
            <span className="font-mono text-2xl md:text-4xl text-zinc-100 font-semibold tracking-wider break-all select-all">
              {uuid}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
            <CopyButton textToCopy={uuid} variant="default" text="Copy to Clipboard" className="w-full sm:w-auto min-w-[180px] shadow-lg shadow-indigo-500/20 transition-transform hover:-translate-y-0.5" />
            <button 
              onClick={generateUuid}
              className="w-full sm:w-auto px-6 py-2.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-100 rounded-md text-sm font-semibold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 group"
            >
              <RefreshCw className="h-4 w-4 group-hover:rotate-180 transition-transform duration-500" />
              Generate New
            </button>
          </div>
        </div>
      </div>

      {history.length > 1 && (
         <div className="space-y-4 pt-6 max-w-2xl mx-auto">
            <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2 mb-4">
              <History className="h-4 w-4" /> Recent Generations
            </h3>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden divide-y divide-zinc-800/50 shadow-md">
              {history.slice(1).map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 hover:bg-zinc-800/40 transition-colors">
                  <span className="font-mono text-sm md:text-base text-zinc-300 select-all">{item}</span>
                  <CopyButton textToCopy={item} text="Copy" variant="outline" className="h-8 text-xs font-semibold px-4 w-full sm:w-auto" />
                </div>
              ))}
            </div>
         </div>
      )}

      {/* SEO Content Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 space-y-12">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">What is a UUID (v4) Generator?</h2>
          <p className="text-zinc-400 leading-relaxed">
            A UUID (Universally Unique Identifier) Generator is a developer tool used for generating standard 128-bit numbers. UUIDs are widely applied in computer systems, relational databases like PostgreSQL, and modern application development as unique file names, random session keys, and database primary keys.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            Our tool specifically generates <strong>UUID v4</strong> strings. A v4 UUID is generated entirely through pseudo-random algorithms, making the likelihood of generating a collision nearly impossible. Using UUIDs instead of auto-incrementing integers (like 1, 2, 3) prevents malicious users from easily guessing the total volume of your users and endpoints.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">How to Use the UUID Generator</h2>
          <ul className="list-decimal list-inside space-y-2 text-zinc-400">
            <li>Open the tool. A cryptographically sound UUID is generated and displayed instantly on the screen as the main interface loads.</li>
            <li>Click the primary <strong className="text-indigo-400">Copy to Clipboard</strong> button to instantly copy the currently displayed standard 36-character UUID string.</li>
            <li>If you need another UUID immediately, click the <strong className="text-zinc-200">Generate New</strong> button below the interface box to produce a fresh UUID instantly.</li>
            <li>As you generate new iterations, previous UUIDs are saved temporarily under the "Recent Generations" board. You can easily access and copy previously generated keys with one click.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">UUID Format Example</h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            A standard UUID contains exactly 32 lowercase hexadecimal characters (0-9, a-f) and 4 hyphens, grouped in a strict <code>8-4-4-4-12</code> configuration. The example below highlights the exact format version:
          </p>
          <div className="bg-zinc-950 p-6 rounded-lg border border-zinc-800">
            <span className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wide">Sample UUID v4 String Pattern</span>
            <code className="text-lg md:text-xl font-mono text-zinc-300 break-all select-all block">123e4567-e89b-42d3-a456-426614174000</code>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Are your UUIDs unique and safe?</h3>
              <p className="text-zinc-400">Yes, our UUID generator ensures uniqueness by calling your browser's native cryptographic `crypto.randomUUID()` method. Because this action processes locally on your private device memory, the keys are completely unique, entirely private, and mathematically un-guessable.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Will the generated UUIDs persist across page reloads?</h3>
              <p className="text-zinc-400">No. Your temporary UUID history list is deleted immediately if you refresh the page or navigate away. This is an intentional security design choice, emphasizing the privacy of your session generation.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Why UUIDs over incrementing integers?</h3>
              <p className="text-zinc-400">UUIDs provide security through obscurity. If you run a web API where users access objects via `api.com/users/4`, malicious scrapers can easily request `/users/5`. If instead you route them to `api.com/users/[UUID]`, malicious mass-scraping architectures mathematically fail.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
