import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Link, ArrowRightLeft, AlertCircle } from "lucide-react";
import { cn } from "../utils/cn";

export function UrlEncoder() {
  useSeo("URL Encoder & Decoder Online - QuickDevToolsHub", "Free online utility to safely encode or decode URLs for API requests and web development. Handle special characters in query params easily.");

  const [input, setInput] = useState("");
  const [mode, setMode] = useState("encode");

  const getProcessedOutput = () => {
    if (!input) return "";
    try {
      return mode === "encode" ? encodeURIComponent(input) : decodeURIComponent(input);
    } catch {
      return "";
    }
  };

  const output = getProcessedOutput();
  const error = mode === "decode" && input && !output ? "Invalid URL format for decoding." : null;

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Link className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">URL Encoder & Decoder</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Safely encode or decode your URLs. This tool is perfect for preparing data for API query parameters, ensuring special characters don't break your web requests.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 md:p-8 shadow-xl space-y-6 transition-colors duration-300">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex bg-zinc-950 light:bg-zinc-100 p-1 rounded-lg border border-zinc-800 light:border-zinc-200 shadow-inner w-full sm:w-auto">
            <button
              onClick={() => setMode("encode")}
              className={cn(
                "flex-1 sm:flex-none px-8 py-2.5 rounded-md text-sm font-semibold transition-all outline-none",
                mode === "encode" ? "bg-zinc-800 light:bg-white text-zinc-100 light:text-zinc-900 shadow ring-1 ring-zinc-700 light:ring-zinc-200" : "text-zinc-400 light:text-zinc-500 hover:text-zinc-200 light:hover:text-zinc-800"
              )}
            >
              Encode URL
            </button>
            <button
              onClick={() => setMode("decode")}
              className={cn(
                "flex-1 sm:flex-none px-8 py-2.5 rounded-md text-sm font-semibold transition-all outline-none",
                mode === "decode" ? "bg-zinc-800 light:bg-white text-zinc-100 light:text-zinc-900 shadow ring-1 ring-zinc-700 light:ring-zinc-200" : "text-zinc-400 light:text-zinc-500 hover:text-zinc-200 light:hover:text-zinc-800"
              )}
            >
              Decode URL
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div className="flex flex-col space-y-3 w-full h-full">
            <label className="font-semibold text-zinc-300 light:text-zinc-700 text-sm px-1">Input Text</label>
            <textarea
              className="w-full h-48 md:h-72 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-5 font-mono text-sm text-zinc-200 light:text-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-y transition-all shadow-inner"
              placeholder={mode === "encode" ? "Paste text here to encode for URL uses..." : "Paste encoded URL string here to decode..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="flex flex-col space-y-3 w-full h-full">
            <div className="flex justify-between items-center text-sm px-1">
              <label className="font-semibold text-zinc-300 light:text-zinc-700">Output Result</label>
              <CopyButton textToCopy={output} variant="outline" disabled={!output} />
            </div>
            <textarea
              className="w-full h-48 md:h-72 bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 rounded-xl p-5 font-mono text-sm text-zinc-100 light:text-zinc-900 focus:outline-none resize-y shadow-inner transition-colors duration-300"
              readOnly
              value={output}
              placeholder="The processed URL output will appear here..."
            />
          </div>
        </div>

        {error && (
            <div className="flex items-center gap-2 text-red-400 text-sm font-medium bg-red-400/10 p-4 rounded-lg border border-red-500/20 animate-in fade-in">
              <AlertCircle className="h-5 w-5" />
              {error}
            </div>
        )}
      </div>

      {/* SEO Content */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">What is URL Encoding and Decoding?</h2>
          <p className="text-zinc-400 light:text-zinc-600 leading-relaxed">
            URL encoding (percent-encoding) is a mechanism for encoding information in a Uniform Resource Identifier (URI). Characters that are not permitted in a URL must be encoded into a format that ensures they are transmitted correctly across the web. For example, spaces are converted into <code>%20</code>.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">How to use the URL Tool</h2>
          <ul className="list-decimal list-inside space-y-2 text-zinc-400 light:text-zinc-600">
            <li>Select your mode: <strong>Encode</strong> to transform text into a safe URL format, or <strong>Decode</strong> to convert an encoded string back to human-readable text.</li>
            <li>Paste your input into the first box.</li>
            <li>Copy the instantly generated result from the second box using the copy button.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">FAQ Section</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 light:text-zinc-800">Why do I need to encode URLs?</h3>
              <p className="text-zinc-400 light:text-zinc-600">Browsers and servers only support specific characters in the URL string. If you have characters like spaces, slashes, or symbols in your query parameters, they might be misinterpreted by the server. Encoding replaces these with safe ASCII sequences.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 light:text-zinc-800">Is this tool secure?</h3>
              <p className="text-zinc-400 light:text-zinc-600">Yes. Like all tools on QuickDevToolsHub, the URL encoding and decoding happens entirely in your browser. Your data is never sent to our servers.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
