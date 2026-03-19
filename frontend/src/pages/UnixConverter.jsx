import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Clock, Download, AlertCircle, RefreshCcw } from "lucide-react";
import { DateTime } from "luxon";

export function UnixConverter() {
  useSeo("Unix Timestamp Converter Online - QuickDevToolsHub", "Convert Unix timestamps to human-readable dates or dates back to Unix timestamps. Free, accurate, and secure online utility for developers.");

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
    <div className="max-w-5xl mx-auto space-y-10 py-6 px-4">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Clock className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">Unix Timestamp Converter</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Quickly convert between Unix Epoch timestamps and human-readable dates according to your local time or UTC. Perfect for debugging database records and API logs.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-8 md:p-10 shadow-2xl transition-colors duration-300 space-y-8">
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest px-1">Unix Timestamp (Seconds)</label>
                    <button onClick={() => updateFromUnix(Math.floor(Date.now() / 1000))} className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                        <RefreshCcw className="h-3 w-3" /> Current Time
                    </button>
                </div>
                <input
                    type="number"
                    className="w-full bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 font-mono text-2xl text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner"
                    value={unix}
                    onChange={(e) => updateFromUnix(e.target.value)}
                />
            </div>

            <div className="space-y-4 pt-10 border-t border-zinc-800 light:border-zinc-200">
                <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest px-1">Human Readable Date (ISO)</label>
                <input
                    type="text"
                    className="w-full bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 font-mono text-lg text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner"
                    value={date}
                    onChange={(e) => updateFromDate(e.target.value)}
                />
            </div>

            {error && (
                <div className="mt-6 flex items-center gap-2 text-red-500 text-sm font-medium bg-red-400/10 p-4 rounded-xl border border-red-500/20 animate-in slide-in-from-top-2">
                    <AlertCircle className="h-5 w-5" />
                    {error}
                </div>
            )}
        </div>

        <div className="space-y-10">
            <div className="bg-zinc-950 light:bg-zinc-100 border border-zinc-900 light:border-zinc-200 p-8 rounded-3xl shadow-xl space-y-6 transition-colors duration-300 transition-shadow">
                <h3 className="text-xs font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Formatted Results</h3>
                <div className="space-y-6">
                    <div className="space-y-2">
                        <span className="text-xs text-zinc-500 light:text-zinc-400 font-bold uppercase tracking-widest block">Local Time Zone</span>
                        <div className="text-zinc-100 light:text-zinc-900 font-semibold text-lg">{DateTime.fromSeconds(parseInt(unix)).toFormat('DDDD, ttt')}</div>
                    </div>
                    <div className="space-y-2">
                        <span className="text-xs text-zinc-500 light:text-zinc-400 font-bold uppercase tracking-widest block">UTC Format</span>
                        <div className="text-zinc-100 light:text-zinc-900 font-semibold text-lg">{DateTime.fromSeconds(parseInt(unix)).toUTC().toFormat('DDDD, ttt')}</div>
                    </div>
                     <div className="space-y-2">
                         <span className="text-xs text-zinc-500 light:text-zinc-400 font-bold uppercase tracking-widest block">Relative Time</span>
                         <div className="text-indigo-400 light:text-indigo-600 font-bold text-lg italic">{DateTime.fromSeconds(parseInt(unix)).toRelative()}</div>
                     </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
