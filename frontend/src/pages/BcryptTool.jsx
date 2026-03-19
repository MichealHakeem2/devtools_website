import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { ShieldAlert, Hash, RefreshCcw, CheckCircle2, XCircle } from "lucide-react";
import bcrypt from "bcryptjs";
import { cn } from "../utils/cn";

export function BcryptTool() {
  useSeo("Bcrypt Hash Generator & Validator Online - QuickDevToolsHub", "Generate or verify Bcrypt password hashes securely. Free online tool for security professionals and application developers.");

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
    <div className="max-w-5xl mx-auto space-y-10 py-6 px-4">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <ShieldAlert className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">Bcrypt Generator & Validator</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Securely hash passwords or verify them against existing bcrypt hashes. This implementation uses the robust <strong>Blowfish-based</strong> algorithm for maximum cryptographic security.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-8 shadow-xl space-y-6 transition-colors duration-300">
          <h2 className="text-lg font-bold text-zinc-100 light:text-zinc-900">Hash Generator</h2>
          <div className="space-y-4">
            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Plaintext String</label>
                <input
                    type="text"
                    className="w-full bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-4 text-zinc-100 light:text-zinc-900 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner"
                    placeholder="Enter password..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Salt Rounds ({rounds})</label>
                <input
                    type="range" min="4" max="15" step="1"
                    className="w-full accent-indigo-500"
                    value={rounds}
                    onChange={(e) => setRounds(parseInt(e.target.value))}
                />
            </div>
            <button
                onClick={handleGenerate}
                disabled={!input}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-indigo-500/20 active:scale-95"
            >
                Generate Bcrypt Hash
            </button>
            {hash && (
                <div className="pt-4 space-y-3 animate-in fade-in">
                    <div className="flex justify-between items-center text-xs font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">
                        <span>Generated Hash</span>
                        <CopyButton textToCopy={hash} variant="outline" />
                    </div>
                    <div className="w-full p-4 bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 rounded-xl font-mono text-xs break-all text-cyan-400 light:text-cyan-700 shadow-inner ring-1 ring-zinc-800/20 transition-colors duration-300">
                        {hash}
                    </div>
                </div>
            )}
          </div>
        </div>

        <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-8 shadow-xl space-y-6 transition-colors duration-300">
          <h2 className="text-lg font-bold text-zinc-100 light:text-zinc-900">Hash Validator</h2>
          <div className="space-y-4">
             <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Plaintext String</label>
                <input
                    type="text"
                    className="w-full bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-4 text-zinc-100 light:text-zinc-900 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner"
                    placeholder="Enter string to verify..."
                    value={verifyText}
                    onChange={(e) => setVerifyText(e.target.value)}
                />
            </div>
            <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Existing Bcrypt Hash</label>
                <input
                    type="text"
                    className="w-full bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-4 text-zinc-100 light:text-zinc-900 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner"
                    placeholder="$2a$10$..."
                    value={verifyHash}
                    onChange={(e) => setVerifyHash(e.target.value)}
                />
            </div>
            <button
                onClick={handleVerify}
                disabled={!verifyText || !verifyHash}
                className="w-full py-4 bg-zinc-800 light:bg-zinc-200 hover:bg-zinc-700 light:hover:bg-zinc-300 text-zinc-100 light:text-zinc-900 font-bold rounded-xl transition-all shadow-lg active:scale-95"
            >
                Verify Match
            </button>
            {isValid !== null && (
                <div className={cn("mt-6 p-5 rounded-2xl flex items-center justify-center gap-4 border transition-all animate-all duration-300", isValid ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-red-500/10 border-red-500/30 text-red-500 font-bold")}>
                    {isValid ? <CheckCircle2 className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
                    <span className="text-lg font-bold uppercase tracking-tight italic">
                        {isValid ? "Passwords Match!" : "No Match Found"}
                    </span>
                </div>
            )}
          </div>
        </div>
      </div>

      {/* SEO Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-4">Why Bcrypt?</h2>
          <p className="text-zinc-400 light:text-zinc-600 leading-relaxed text-sm">
            Bcrypt is an adaptive hashing algorithm that incorporates a <strong>salt</strong> to protect against rainbow table attacks. Its primary strength lies in its "cost factor" (salt rounds), which determines how computationally intensive the hashing process is. This makes it highly resistant to modern brute-force hardware like GPUs and ASICs.
          </p>
        </section>

        <section className="bg-zinc-950 light:bg-zinc-50 border border-zinc-900 light:border-zinc-200 p-8 rounded-3xl transition-colors duration-300">
            <h3 className="text-xl font-bold text-zinc-100 light:text-zinc-800 mb-6 italic font-serif">Frequently Asked Questions</h3>
            <div className="grid md:grid-cols-2 gap-10">
                <div>
                   <h4 className="font-bold text-zinc-200 light:text-zinc-800 mb-2">Can I recover my password if I lose the hash?</h4>
                   <p className="text-zinc-400 light:text-zinc-600 text-xs">No. Bcrypt is a <strong>one-way hashing algorithm</strong>. Like all secure cryptographic functions, it cannot be reversed to find the original plaintext string.</p>
                </div>
                <div>
                    <h4 className="font-bold text-zinc-200 light:text-zinc-800 mb-2">What salt round should I use?</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-xs">The industry standard is usually <strong>10 to 12 rounds</strong>. Higher rounds provide better security but increase the time it takes to authenticate a user. Choose a balance that fits your application's performance goals.</p>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
