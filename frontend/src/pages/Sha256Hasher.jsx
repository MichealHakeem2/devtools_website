import { useState, useEffect } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Hash, ShieldCheck, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Binary, Lock, RefreshCw, CheckCircle2 } from "lucide-react";

export function Sha256Hasher() {
  useSeo("Free SHA256 Hasher Online Secure - QuickDevToolsHub", "Generate secure SHA-256 hashes for your strings instantly. Free, secure, and 100% private online hashing tool for developers and security audits.");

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
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Hash className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Free SHA256 Hasher Online</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Securely generate cryptographic signatures for your data. The industry standard for data integrity, checksums, and secure identifier generation.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-16 shadow-2xl transition-all space-y-12">
        <div className="space-y-6">
          <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Zap className="h-4 w-4" /> Source Text Character Stream</label>
          <textarea
            className="w-full h-40 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-8 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 text-xl font-mono shadow-inner transition-all italic leading-relaxed"
            placeholder="Type or paste any sensitive string here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className="space-y-6 relative group">
          <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-zinc-400 px-1 italic">
             <span className="flex items-center gap-2"><Binary className="h-4 w-4" /> Calculated SHA-256 Digest Output</span>
             <CopyButton textToCopy={output} variant="outline" className="border-0 shadow-none hover:bg-transparent" />
          </div>
          <div className="w-full bg-zinc-950 border border-zinc-800 rounded-[2.5rem] p-12 font-mono text-cyan-400 text-sm md:text-2xl break-all shadow-xl relative overflow-hidden text-center transition-all italic min-h-[160px] flex items-center justify-center">
            <div className="absolute top-0 right-0 p-6 opacity-5 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[2s] pointer-events-none"><Sparkles className="h-12 w-12" /></div>
            {output || "// SHA-256 fingerprint will manifest here..."}
          </div>
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is SHA-256?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   SHA-256 stands for Secure Hash Algorithm 256-bit. It is a cryptographic hash function that takes an input and produces a fixed-size 256-bit (32-byte) number. This digest is unique to the specific input—even a single bit change in the source text results in a completely different hash output, a phenomenon known as the "Avalanche Effect."
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why It's Secure</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    SHA-256 is part of the SHA-2 family, designed by the NSA. It is "Collision Resistant," meaning it is mathematically impossible to find two different inputs that produce the same hash. Furthermore, it is a "One-Way Function," ensuring that even with massive computing power, you cannot reverse-engineer the original text from the hash result.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Zap className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Local Cryptography</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    At QuickDevToolsHub, we prioritize your data privacy. Our Hasher tool leverages the **Web Crypto API built directly into your browser**. Your source text never travels over the network, never hits our servers, and is never logged. The hashing calculations are performed entirely on your local CPU for maximum security.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Data Integrity</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In modern software engineering, SHA-256 is the cornerstone of data verification. From verifying Linux ISO downloads to securing Git commits and powering Blockchain ledger technology, SHA-256 provides a reliable "Digital Fingerprint." Use our tool to generate checksums for your configuration files, create secure session IDs, or audit data consistency across multiple databases without exposing the raw data itself.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Lock className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Security Pro-Tip:</p>
                        "While SHA-256 is excellent for data integrity and checksums, we recommend using Bcrypt (available in our security tools) for password storage. Bcrypt includes salting and a work factor to prevent GPU-accelerated rainbow table attacks."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Generates standard 64-character hexadecimal digest strings.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports high-length string inputs for complex data auditing.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><RefreshCw className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Real-time reactive hashing as you type or paste your data.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Hasher FAQ: Cryptographic Metadata</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Is SHA-256 better than MD5?", a: "Drastically. MD5 is 'broken' and vulnerable to collision attacks. SHA-256 offers significantly higher bit security and is current industry standard for security-critical applications." },
                    { q: "How long is the SHA-256 output?", a: "The output is always 64 hexadecimal characters long, regardless of whether you hash a single word or a massive text document." },
                    { q: "What is an 'Avalanche Effect'?", a: "It's a property where a small change in input (like changing a dot to a comma) causes a huge, unpredictable change in the output hash." },
                    { q: "Is this tool safe for passwords?", a: "For identifying password patterns, yes. For storage, use Bcrypt with a random salt to prevent pre-computed dictionary attacks." }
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
