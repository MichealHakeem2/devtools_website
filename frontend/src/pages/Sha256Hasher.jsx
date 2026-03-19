import { useState, useEffect } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Hash } from "lucide-react";

export function Sha256Hasher() {
  useSeo("SHA256 Hasher Online - QuickDevToolsHub", "Generate secure SHA-256 hashes for your strings instantly. Free, secure, and private online hashing tool for developers.");

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const generateHash = async (text) => {
    if (!text) return "";
    const msgUint8 = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  };

  useEffect(() => {
    generateHash(input).then(setOutput);
  }, [input]);

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Hash className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">SHA256 Online Hasher</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Quickly generate a cryptographic SHA-256 hash for any text input. Perfect for creating checksums or securing configuration strings privately.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 md:p-10 shadow-xl space-y-8 transition-colors duration-300">
        <div className="space-y-4">
          <label className="text-sm font-semibold text-zinc-200 light:text-zinc-800 italic">Enter Source Text</label>
          <input
            type="text"
            className="w-full bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-6 text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-xl font-mono shadow-inner transition-all"
            placeholder="Type or paste any text string here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm px-1 font-bold uppercase tracking-widest text-zinc-500 light:text-zinc-400">
            <span>Resulting SHA256 Hash</span>
            <CopyButton textToCopy={output} variant="outline" />
          </div>
          <div className="w-full bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 rounded-xl p-8 font-mono text-cyan-400 light:text-cyan-700 text-sm md:text-xl break-all shadow-inner ring-1 ring-zinc-800/50 overflow-hidden text-center transition-colors duration-300">
            {output || "// Output will appear here..."}
          </div>
        </div>
      </div>

      {/* SEO Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">What is SHA-256?</h2>
          <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">
            SHA-256 (Secure Hash Algorithm 256-bit) is a cryptographic signature algorithm that produces a fixed-size 256-bit hash. It is designed to be a one-way function, meaning it's virtually impossible to reconstruct the original input from the hash value. Commonly used for SSL certificates, digital signatures, and data integrity checks.
          </p>
        </section>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-zinc-950 light:bg-zinc-50 p-6 rounded-2xl border border-zinc-900 light:border-zinc-200 transition-colors duration-300">
            <h3 className="text-lg font-bold text-zinc-200 light:text-zinc-800 mb-4 font-mono uppercase tracking-tighter">Use Cases</h3>
            <ul className="list-disc list-inside text-zinc-400 light:text-zinc-600 text-xs space-y-2">
              <li>Verifying the integrity of file downloads.</li>
              <li>Generating session IDs or tokens.</li>
              <li>Storing password checksums (though bcrypt is preferred for salts).</li>
              <li>Blockchain and Cryptocurrency infrastructure.</li>
            </ul>
          </div>
          <div className="bg-zinc-950 light:bg-zinc-50 p-6 rounded-2xl border border-zinc-900 light:border-zinc-200 transition-colors duration-300">
             <h3 className="text-lg font-bold text-zinc-200 light:text-zinc-800 mb-4 font-mono uppercase tracking-tighter">Secure & Local</h3>
             <p className="text-zinc-400 light:text-zinc-600 text-xs leading-relaxed">
               QuickDevToolsHub prioritizes your security. Our <strong>online hashing tool</strong> utilizes the native Web Crypto API within your browser. This means your data never travels across the internet to reach our server—the calculation happens entirely on your device.
             </p>
          </div>
        </div>

        <section className="space-y-6 pt-6">
            <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">FAQ Section</h2>
            <div className="space-y-6">
                <div>
                     <h4 className="font-semibold text-zinc-200 light:text-zinc-800 underline underline-offset-4 decoration-indigo-500/30 font-bold italic">Is SHA-256 unique?</h4>
                     <p className="text-zinc-400 light:text-zinc-600 text-sm mt-2">Technically, yes. Collisions (two different inputs producing the same hash) are astronomically improbable, making it the industry standard for secure data identification.</p>
                </div>
                <div>
                    <h4 className="font-semibold text-zinc-200 light:text-zinc-800 underline underline-offset-4 decoration-indigo-500/30 font-bold italic">Can I reverse a SHA-256 hash?</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-sm mt-2">No. Hashing is a one-way process. To "crack" a hash, one would have to use brute-force or dictionary attacks to find a matching input string.</p>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
