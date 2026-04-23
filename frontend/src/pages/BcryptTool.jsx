import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { ShieldAlert, Hash, RefreshCcw, CheckCircle2, XCircle, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Lock, ShieldCheck, Key } from "lucide-react";
import bcrypt from "bcryptjs";
import { cn } from "../utils/cn";

export function BcryptTool() {
  useSeo("Free Bcrypt Hash Generator & Validator Online - QuickDevToolsHub", "Generate or verify Bcrypt password hashes securely. Fast, secure, and 100% private online tool for security professionals and application developers using Blowfish hashing.");

  const [input, setInput] = useState("");
  const [rounds, setRounds] = useState(10);
  const [hash, setHash] = useState("");
  
  const [verifyText, setVerifyText] = useState("");
  const [verifyHash, setVerifyHash] = useState("");
  const [isValid, setIsValid] = useState(null);

  const handleGenerate = () => {
    if (!input) return;
    const salt = bcrypt.genSaltSync(rounds);
    const newHash = bcrypt.hashSync(input, salt);
    setHash(newHash);
  };

  const handleVerify = () => {
    if (!verifyText || !verifyHash) return;
    try {
      const match = bcrypt.compareSync(verifyText, verifyHash);
      setIsValid(match);
    } catch {
      setIsValid(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <ShieldAlert className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Bcrypt Hash Generator & Checker</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Secure your application credentials with industry-standard Blowfish hashing. Generate salted hashes or verify existing credentials with 100% client-side privacy.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-12 shadow-2xl transition-all space-y-10 group/gen">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20"><Key className="h-5 w-5 text-indigo-500" /></div>
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Hash Generator</h2>
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Input Plaintext String</label>
                <input
                    type="password"
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 text-indigo-600 dark:text-indigo-400 font-mono text-lg focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-all italic"
                    placeholder="Enter sensitive string..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
            </div>
            <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic">Salt Rounds (Complexity Factor)</label>
                  <span className="text-indigo-500 font-black italic text-sm">{rounds}</span>
                </div>
                <input
                    type="range" min="4" max="15" step="1"
                    className="w-full accent-indigo-500 h-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                    value={rounds}
                    onChange={(e) => setRounds(parseInt(e.target.value))}
                />
            </div>
            <button
                onClick={handleGenerate}
                disabled={!input}
                className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black text-[11px] uppercase tracking-widest rounded-2xl transition-all shadow-xl active:scale-95 group flex items-center justify-center gap-3"
            >
                <RefreshCcw className="h-4 w-4 group-hover:rotate-180 transition-transform duration-700" /> Generate Secure Hash
            </button>
            {hash && (
                <div className="pt-6 space-y-4 animate-in slide-in-from-top-4 duration-500">
                    <div className="flex justify-between items-center text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">
                        <span className="flex items-center gap-2"><Lock className="h-4 w-4" /> Resulting Bcrypt Fingerprint</span>
                        <CopyButton textToCopy={hash} variant="outline" className="border-0 shadow-none hover:bg-transparent" />
                    </div>
                    <div className="w-full p-8 bg-zinc-950 border border-zinc-900 rounded-[2rem] font-mono text-sm break-all text-cyan-400 shadow-2xl ring-1 ring-zinc-800/50 transition-all italic relative overflow-hidden text-center leading-relaxed">
                        <div className="absolute top-0 right-0 p-4 opacity-5 scale-150 rotate-12 group-hover/gen:rotate-[360deg] transition-transform duration-[2s] pointer-events-none"><Sparkles className="h-10 w-10" /></div>
                        {hash}
                    </div>
                </div>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-12 shadow-2xl transition-all space-y-10">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20"><ShieldCheck className="h-5 w-5 text-indigo-500" /></div>
            <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Hash Validator</h2>
          </div>
          <div className="space-y-6">
             <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Plaintext String to Test</label>
                <input
                    type="password"
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 text-indigo-600 dark:text-indigo-400 font-mono focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-all italic"
                    placeholder="Enter string to verify..."
                    value={verifyText}
                    onChange={(e) => setVerifyText(e.target.value)}
                />
            </div>
            <div className="space-y-3">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Stored Bcrypt Hash Digest</label>
                <input
                    type="text"
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 text-zinc-500 font-mono focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-all italic text-xs"
                    placeholder="$2a$10$..."
                    value={verifyHash}
                    onChange={(e) => setVerifyHash(e.target.value)}
                />
            </div>
            <button
                onClick={handleVerify}
                disabled={!verifyText || !verifyHash}
                className="w-full h-16 bg-zinc-950 hover:bg-black disabled:opacity-50 text-white font-black text-[11px] uppercase tracking-widest rounded-2xl transition-all shadow-xl active:scale-95 group flex items-center justify-center gap-3"
            >
                <RefreshCcw className="h-4 w-4 group-hover:rotate-180 transition-transform duration-700" /> Run Verification Engine
            </button>
            {isValid !== null && (
                <div className={cn("mt-6 p-10 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 border-2 transition-all animate-in zoom-in-95 duration-500 shadow-2xl", isValid ? "bg-green-500/5 border-green-500/20 text-green-500" : "bg-red-500/5 border-red-500/20 text-red-500")}>
                    <div className={cn("h-16 w-16 rounded-full flex items-center justify-center border-2 mb-2", isValid ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30")}>
                      {isValid ? <CheckCircle2 className="h-8 w-8" /> : <XCircle className="h-8 w-8" />}
                    </div>
                    <span className="text-2xl font-black uppercase tracking-tighter italic">
                        {isValid ? "Authentic Match Found!" : "Verification Failed"}
                    </span>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">
                      {isValid ? "The plaintext matches the cryptographic digest." : "The provided string does not match the stored hash."}
                    </p>
                </div>
            )}
          </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Lock className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is Bcrypt?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   Bcrypt is an adaptive hashing function for passwords based on the Blowfish cipher. It is designed to be slow, which is its main security feature. By increasing the "cost factor" (salt rounds), you can make common brute-force attacks like rainbow tables and GPU hardware clusters virtually ineffective against your user's credentials.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Adaptive Salts</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Unlike MD5 or SHA256, Bcrypt includes a random salt within the hash string itself. This ensures that even if two users have the same password, their resulting Bcrypt hashes will be completely different. This "Unique Fingerprint" property is what makes it the industry standard for database password storage across all major frameworks.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Zap className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">100% Client-Side Privacy</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Data privacy is our core mission. Our Bcrypt tool uses a robust JavaScript implementation that runs **entirely in your local browser instance**. Your passwords and existing hashes are never transmitted over the internet, never stored on our servers, and never logged, providing you with absolute security for auditing production data.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Security Protocols</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In the landscape of modern security, password hashing is not just about complexity—it's about time. Bcrypt's Work Factor (Salt Rounds) allows you to tune the time it takes to verify a password. As hardware becomes more powerful, you can simply increase the salt rounds to maintain the same level of security against attackers. This "Future Proofing" makes Bcrypt an essential component for any developer building login systems, authentication APIs, or secure identity providers.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Lightbulb className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Architecture Pro-Tip:</p>
                        "A salt round of 10 is usually the sweet spot, taking roughly 100ms on a modern CPU. This is fast enough for a good user experience but slow enough to make cracking millions of hashes impossibly expensive for attackers."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports customizable salt rounds from 4 to 15 (Future-Proof).</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><ShieldCheck className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Cryptographically secure verification against existing digests.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><RefreshCcw className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">High-speed Blowfish implementation for zero-lag browser processing.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Bcrypt FAQ: Security Metadata</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Can I reverse an existing Bcrypt hash?", a: "No. Bcrypt is a one-way cryptographic function. The only way to find the original password is to test potential strings against it (brute force)." },
                    { q: "Is Bcrypt better than Argon2?", a: "Argon2 is technically more modern and memory-hard, but Bcrypt remains the industry standard due to its maturity and wide library support." },
                    { q: "Why is the generator slow at high rounds?", a: "That's the point! High rounds increase the CPU cycles required for each calculation, making it expensive for hackers to brute-force." },
                    { q: "Where should I store Bcrypt hashes?", a: "Store them in your database's password column using a CHAR(60) or TEXT field. The hash contains the salt and rounds information." }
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
