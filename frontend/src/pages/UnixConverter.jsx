import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Clock, Download, AlertCircle, RefreshCcw, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Binary, Code2, Calendar, Globe } from "lucide-react";
import { DateTime } from "luxon";

export function UnixConverter() {
  useSeo("Free Unix Timestamp Converter Online Pro - QuickDevToolsHub", "Convert Unix timestamps to human-readable dates or dates back to Unix timestamps. Free, accurate, and 100% private online utility for developers and sysadmins.");

  const [unix, setUnix] = useState(() => Math.floor(Date.now() / 1000).toString());
  const [error, setError] = useState(null);

  const getDisplayDate = () => {
    const dt = DateTime.fromSeconds(parseInt(unix));
    return dt.isValid ? dt.toISO() : "";
  };

  const date = getDisplayDate();

  const updateFromUnix = (val) => {
    setUnix(val);
    setError(DateTime.fromSeconds(parseInt(val)).isValid ? null : "Invalid Unix timestamp.");
  };

  const updateFromDate = (val) => {
    const dt = DateTime.fromISO(val);
    if (dt.isValid) {
      setUnix(Math.floor(dt.toSeconds()).toString());
      setError(null);
    } else {
      setError("Invalid date format (use ISO 8601).");
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Clock className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Unix Timestamp Converter Pro</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Translate between computer Epoch time and human-readable dates instantly. Perfect for debugging database logs, API responses, and server-side configurations.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3.5rem] p-10 md:p-12 shadow-2xl transition-all space-y-10 group/input">
            <div className="space-y-6">
                <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2 italic"><Binary className="h-4 w-4" /> Unix Seconds (Epoch)</label>
                    <button 
                      onClick={() => updateFromUnix(Math.floor(Date.now() / 1000))} 
                      className="text-[10px] font-black uppercase tracking-widest text-indigo-500 hover:text-indigo-600 flex items-center gap-1 transition-colors italic px-3 py-1 bg-indigo-500/5 rounded-full border border-indigo-500/10"
                    >
                        <RefreshCcw className="h-3 w-3" /> Sync Now
                    </button>
                </div>
                <input
                    type="number"
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[2rem] p-8 font-mono text-3xl text-indigo-600 dark:text-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-all italic"
                    value={unix}
                    onChange={(e) => updateFromUnix(e.target.value)}
                />
            </div>

            <div className="space-y-6 pt-10 border-t border-zinc-100 dark:border-zinc-800">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Calendar className="h-4 w-4" /> ISO 8601 Date String</label>
                <div className="relative">
                   <input
                       type="text"
                       className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 rounded-[2rem] p-8 font-mono text-lg text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-all italic"
                       value={date}
                       onChange={(e) => updateFromDate(e.target.value)}
                   />
                   <div className="absolute top-0 right-0 p-8 opacity-5 scale-150 rotate-12 group-hover/input:rotate-[360deg] transition-transform duration-[2s] pointer-events-none"><Sparkles className="h-10 w-10 text-indigo-500" /></div>
                </div>
            </div>

            {error && (
                <div className="mt-6 flex items-center gap-3 text-red-500 text-sm font-black uppercase tracking-tight bg-red-500/5 p-6 rounded-2xl border border-red-500/20 animate-in slide-in-from-top-4 italic">
                    <AlertCircle className="h-5 w-5" />
                    {error}
                </div>
            )}
        </div>

        <div className="space-y-10">
            <div className="bg-zinc-950 border border-zinc-900 p-12 rounded-[3.5rem] shadow-2xl space-y-10 relative overflow-hidden group">
                <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest italic opacity-70">Formatted Chronology Results</h3>
                <div className="space-y-10 relative z-10">
                    <div className="space-y-3 group/item">
                        <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest flex items-center gap-2 italic">Local System Time Zone</span>
                        <div className="text-zinc-100 font-black text-2xl tracking-tight italic transition-all group-hover/item:translate-x-2">{DateTime.fromSeconds(parseInt(unix)).toFormat('DDDD, ttt')}</div>
                    </div>
                    <div className="space-y-3 group/item">
                        <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest flex items-center gap-2 italic"><Globe className="h-3 w-3" /> Universal Time (UTC)</span>
                        <div className="text-zinc-400 font-black text-2xl tracking-tight italic transition-all group-hover/item:translate-x-2">{DateTime.fromSeconds(parseInt(unix)).toUTC().toFormat('DDDD, ttt')}</div>
                    </div>
                     <div className="space-y-3 group/item">
                         <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest flex items-center gap-2 italic">Relative Temporal Distance</span>
                         <div className="text-indigo-400 font-black text-3xl tracking-tighter italic transition-all group-hover/item:translate-x-2">{DateTime.fromSeconds(parseInt(unix)).toRelative()}</div>
                     </div>
                </div>
                <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
            </div>
            
            <div className="p-10 bg-indigo-500/5 border border-indigo-500/10 rounded-[2.5rem] flex items-start gap-6 transition-all group hover:bg-indigo-500/10">
               <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform"><Lightbulb className="h-6 w-6 text-indigo-500" /></div>
               <div className="space-y-2">
                  <p className="font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-widest text-[10px] italic">Conversion Pro-Tip:</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium italic">"Unix timestamps are usually measured in seconds. If your timestamp is 13 characters long, it's likely in milliseconds. Divide by 1000 to get the correct seconds for this converter."</p>
               </div>
            </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Clock className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is Unix Epoch?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   The Unix Epoch (or Unix Time) is a system for describing a point in time, defined as the number of seconds that have elapsed since 00:00:00 Coordinated Universal Time (UTC), Thursday, 1 January 1970, minus leap seconds. It is the core timekeeping standard for nearly all modern operating systems and databases.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why It's Essential</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    When debugging API logs, database records (typically stored in `INT` or `BIGINT` formats), or server-side configurations, you'll inevitably encounter large numeric strings. These are Unix timestamps. Converting them to a human-readable format is vital for auditing user activity, timing system events, and verifying data synchronization across global server clusters.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Zap className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">100% Client-Side Privacy</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Security is our baseline. Our Unix Converter executes all date transformations **entirely in your local browser instance** using the high-performance Luxon library. Your timestamps, which often reveal sensitive timing of business logs, are **never uploaded to our servers**, providing absolute confidentiality for your operational data.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Temporal Systems</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In the landscape of distributed systems, time is the most complex variable. Our Unix Converter Pro provides the precision required to audit log entries across different time zones. By displaying Local Time, UTC, and Relative Distance simultaneously, we help developers quickly identify race conditions, cache expiration issues, and session timeout bugs. Whether you're working with Redis TTL values, JWT expiration claims, or database audit trails, having a reliable conversion anchor is a non-negotiable requirement for professional backend engineering.
                    </p>
                    <div className="p-10 bg-white dark:bg-zinc-900 rounded-[3rem] border border-zinc-200 dark:border-zinc-800 shadow-xl relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Code2 className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Development Pro-Tip:</p>
                        "The Year 2038 problem (Y2K38) refers to the time after which 32-bit signed integers will no longer be able to represent time. Ensure your systems are using 64-bit integers to handle dates beyond January 19, 2038."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Binary className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Bi-directional conversion between Unix seconds and ISO 8601 strings.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Displays formatted results for Local and UTC time zones instantly.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><RefreshCcw className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Reactive UI with one-click synchronization to the current system time.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Epoch FAQ: Temporal Metadata</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "What is a Unix Timestamp?", a: "It's a single integer that represents a point in time by counting the number of seconds since the 'Epoch' (January 1st, 1970)." },
                    { q: "Why is the Epoch 1970?", a: "This date was chosen by early Unix developers as an arbitrary starting point for timekeeping in the Unix operating system." },
                    { q: "Is Unix time affected by time zones?", a: "No. Unix time is always relative to UTC. Time zones are a formatting layer applied on top of the raw timestamp." },
                    { q: "Can Unix time go below zero?", a: "Yes. Negative Unix timestamps represent dates prior to January 1, 1970." }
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
