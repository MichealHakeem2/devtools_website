import { useState, useCallback, useEffect } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Hash, RefreshCw, History, ShieldCheck, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Lock, ShieldAlert } from "lucide-react";

export function UuidGenerator() {
  useSeo("UUID Generator v4 Online Free - QuickDevToolsHub", "Generate highly secure, universally unique identifiers (UUID version 4) free and instantly. Used for databases, keys, and unique IDs with zero-collision probability.");

  const [uuid, setUuid] = useState("");
  const [history, setHistory] = useState([]);

  const generateUuid = useCallback(() => {
    const newUuid = crypto.randomUUID();
    setUuid(newUuid);
    setHistory((prev) => [newUuid, ...prev].slice(0, 10)); 
  }, []);

  useEffect(() => {
    generateUuid();
  }, [generateUuid]);

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Hash className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">UUID Generator v4 Online Free</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all underline-offset-4">
            Generate cryptographically strong, universally unique identifiers instantly. The industry standard for database primary keys and secure session management.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-16 shadow-2xl transition-all relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[3s] pointer-events-none"><Sparkles className="h-24 w-24 text-indigo-500" /></div>
        
        <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
          <div className="bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-12 flex flex-col items-center justify-center min-h-[12rem] shadow-inner transition-all hover:border-indigo-500/30 group/box">
            <span className="font-mono text-2xl md:text-5xl text-indigo-600 dark:text-indigo-400 font-black tracking-tight break-all select-all italic drop-shadow-sm">
              {uuid}
            </span>
            <div className="mt-8 opacity-40 flex gap-4 uppercase tracking-[0.3em] font-black text-[10px] text-zinc-400">
               <ShieldCheck className="h-3 w-3" /> Secure V4 Algorithm
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <CopyButton textToCopy={uuid} variant="default" className="w-full sm:w-auto h-16 px-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all shadow-2xl active:scale-95" />
            <button 
              onClick={generateUuid}
              className="w-full sm:w-auto h-16 px-10 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all shadow-xl active:scale-95 flex items-center justify-center gap-4 group/btn"
            >
              <RefreshCw className="h-5 w-5 group-hover/btn:rotate-180 transition-transform duration-700 text-indigo-500" />
              Generate New ID
            </button>
          </div>
        </div>
      </div>

      {history.length > 1 && (
         <div className="space-y-6 pt-6 max-w-4xl mx-auto animate-in slide-in-from-bottom-8 duration-700">
            <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-3 mb-6 italic opacity-70">
              <History className="h-4 w-4" /> Session History Cache
            </h3>
            <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-900 rounded-[2.5rem] overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-900 shadow-2xl">
              {history.slice(1).map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 md:p-8 gap-6 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-all group/item">
                  <span className="font-mono text-sm md:text-lg text-zinc-600 dark:text-zinc-400 select-all font-bold transition-colors group-hover/item:text-indigo-500 italic">{item}</span>
                  <div className="flex items-center gap-4">
                     <span className="text-[10px] font-black uppercase text-zinc-300 dark:text-zinc-800 tracking-widest italic">Sequence {i+1}</span>
                     <CopyButton textToCopy={item} variant="outline" className="h-10 text-[10px] font-black px-6 w-full sm:w-auto uppercase tracking-widest transition-all" />
                  </div>
                </div>
              ))}
            </div>
         </div>
      )}

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4 transition-all">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <Hash className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is a UUID?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   A Universally Unique Identifier (UUID) is a 128-bit number used to identify information in computer systems. While the likelihood that a UUID will be duplicated is not zero, it is so close to zero as to be negligible. This makes it the ideal choice for massive distributed systems where unique primary keys are required without a central coordination authority.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why Version 4?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Version 4 UUIDs are generated using random numbers. Unlike Version 1 (based on time and MAC address), Version 4 contains no traceable information about the machine or time it was generated. This provides a significant privacy advantage, preventing malicious actors from reverse-engineering the generation environment or timing of your records.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Zero-Server Policy</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors font-bold underline decoration-indigo-500/20 underline-offset-4">
                    Security and uniqueness are our top priorities. Our generator runs **100% locally** on your device using the browser's native <code>crypto.randomUUID()</code> API. This ensures that the generated keys are never transmitted over the internet, never logged on our servers, and remain completely private to your session.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700 hover:bg-white dark:hover:bg-zinc-900">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic transition-all group-hover:decoration-indigo-500">The Power of Uniqueness</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In modern application architecture, using incrementing integers (1, 2, 3...) for database IDs is considered a security risk. It allows "Enumeration Attacks," where a user can guess the total size of your database or access neighboring records by simply changing a number in the URL. UUIDs prevent this entirely. By using a 36-character random string, you make it mathematically impossible for an attacker to guess a valid ID, providing a crucial layer of security for your API endpoints.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Lock className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Architecture Pro-Tip:</p>
                        "When using UUIDs as primary keys in relational databases like PostgreSQL or MySQL, consider using the native `UUID` data type rather than a `VARCHAR(36)`. Native UUID types are stored as 16 bytes rather than 36, saving significant disk space and improving indexing performance."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Generates standard 36-character hexadecimal strings with 4 hyphens.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><ShieldCheck className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Cryptographically sound randomness powered by browser-native APIs.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Lightbulb className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Maintains a localized history for rapid multi-key generation workflows.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight text-center italic transition-all group-hover:text-indigo-500">UUID FAQ: Technical Foundations</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {[
                    { q: "What are the odds of a UUID collision?", a: "For a collision to occur with a 50% probability, you would need to generate over 1 billion UUIDs every second for about 85 years. For humans, the probability is effectively zero." },
                    { q: "Can a UUID be decoded?", a: "No. UUID Version 4 contains no embedded data like timestamps or MAC addresses. It is a purely random string of bits, meaning it cannot be 'reversed' to find information about the sender." },
                    { q: "Why are there different versions?", a: "Versions 1 and 2 are time/MAC based. Version 3 and 5 are namespace-based (deterministic). Version 4 is the most popular because it is purely random and provides the highest privacy." },
                    { q: "Is a UUID just a GUID?", a: "Essentially, yes. GUID (Globally Unique Identifier) is Microsoft's implementation of the UUID standard. For most software development purposes, the terms are interchangeable." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">ID Query {i+1}</h4>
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
