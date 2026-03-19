import { useState, useCallback, useEffect } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Binary, ArrowRightLeft, AlertCircle } from "lucide-react";
import { cn } from "../utils/cn";

export function Base64Tool() {
  useSeo("Base64 Encoder & Decoder Online - QuickDevToolsHub", "Free online utility to encode strings into Base64 format or decode Base64 data securely in your browser.");

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("encode"); // 'encode' or 'decode'
  const [error, setError] = useState(null);

  const processText = useCallback((text, currentMode) => {
    setError(null);
    if (!text) {
      setOutput("");
      return;
    }

    try {
      if (currentMode === "encode") {
        // Encode utf-8 to base64 safely
        setOutput(btoa(unescape(encodeURIComponent(text))));
      } else {
        // Decode base64 to utf-8 safely
        setOutput(decodeURIComponent(escape(atob(text.trim()))));
      }
    } catch {
      setError(currentMode === "encode" ? "Failed to encode text." : "Invalid Base64 string format.");
      setOutput("");
    }
  }, []);

  // Process text on mode or input change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    processText(input, mode);
  }, [input, mode, processText]);

  const toggleMode = () => {
    // Swap input and output, change mode
    setMode((prev) => (prev === "encode" ? "decode" : "encode"));
    if (!error && output) {
      setInput(output);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Binary className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100">Base64 Encoder & Decoder</h1>
          <p className="text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base">
            Quickly encode random strings, text, or data snippets into Base64 format manually. Alternatively, decode existing Base64 strings back into their original text form securely in your browser. Perfect for handling secrets and raw HTML payloads.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-800 shadow-inner w-full sm:w-auto">
            <button
              onClick={() => setMode("encode")}
              className={cn(
                "flex-1 sm:flex-none px-8 py-2.5 rounded-md text-sm font-semibold transition-all outline-none",
                mode === "encode" ? "bg-zinc-800 text-zinc-100 shadow ring-1 ring-zinc-700" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              Encode Text
            </button>
            <button
              onClick={() => setMode("decode")}
              className={cn(
                "flex-1 sm:flex-none px-8 py-2.5 rounded-md text-sm font-semibold transition-all outline-none",
                mode === "decode" ? "bg-zinc-800 text-zinc-100 shadow ring-1 ring-zinc-700" : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              Decode Base64
            </button>
          </div>
          
          <button 
              onClick={toggleMode}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 transition-colors rounded-lg border border-indigo-500/20 font-medium text-sm w-full sm:w-auto justify-center"
            >
              <ArrowRightLeft className="h-4 w-4" /> Swap Arrays
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div className="flex flex-col space-y-3 w-full h-full">
            <div className="flex justify-between items-center text-sm px-1">
              <span className="font-semibold text-zinc-300">Input ({mode === "encode" ? "Plain Text" : "Base64"})</span>
            </div>
            <textarea
              className="w-full h-48 md:h-72 bg-zinc-950 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 font-mono text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-y transition-all shadow-inner"
              placeholder={mode === "encode" ? "Type or paste text to safely encode into Base64..." : "Paste Base64 string to decode..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="flex flex-col space-y-3 w-full h-full">
            <div className="flex justify-between items-center text-sm px-1">
              <span className="font-semibold text-zinc-300">Output ({mode === "encode" ? "Base64" : "Plain Text"})</span>
              <CopyButton textToCopy={output} variant="outline" disabled={!output} />
            </div>
            <textarea
              className="w-full h-48 md:h-72 bg-zinc-950 border border-zinc-800 rounded-xl p-5 font-mono text-sm text-zinc-100 focus:outline-none resize-y shadow-inner cursor-text"
              readOnly
              value={output}
              placeholder={mode === "encode" ? "Encoded Base64 output will appear right here..." : "Decoded plain text will appear here..."}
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

      {/* SEO Content Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 space-y-12">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">What is a Base64 Encoder & Decoder?</h2>
          <p className="text-zinc-400 leading-relaxed">
            A Base64 Encoder and Decoder is an essential tool for developers and administrators explicitly designed to convert raw string values back and forth from their Base64 representation. Standardizing raw data like HTML, SVG strings, and API payloads into an ASCII string format guarantees the safe transmission of the payloads across environments without encountering text-corruption problems.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            Our online Base64 tool performs both encoding (converting text into Base64) and decoding (translating a Base64 string back to human-readable text) through native JavaScript methods utilizing standard Unicode algorithms. This guarantees proper UTF-8 handling globally. 
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">How to Use the Base64 Tool</h2>
          <ul className="list-decimal list-inside space-y-2 text-zinc-400">
            <li>Select your desired mode utilizing the toggle buttons at the top of the interface: <strong className="text-zinc-200">Encode Text</strong> or <strong className="text-indigo-400">Decode Base64</strong>.</li>
            <li>Paste the content you wish to process inside the leftmost <strong className="text-zinc-200">Input Box</strong>.</li>
            <li>The online tool actively encodes or decodes the target string upon every keystroke, delivering the final value instantaneously into the <strong className="text-zinc-200">Output Box</strong> on the right side.</li>
            <li>If you need to rapidly reverse the operation, simply click the <strong className="text-indigo-400">Swap Arrays</strong> button in the middle to flip the content arrays over seamlessly!</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">Base64 Examples</h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            Notice how human text maps reliably down to its ASCII representation without using symbols normally restrictive to internet endpoints.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-800 shadow-sm">
              <span className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wide">Input (Plain Text)</span>
              <code className="text-sm font-mono text-zinc-300">Hello World! Welcome to QuickDevToolsHub.</code>
            </div>
            <div className="bg-zinc-950 p-4 rounded-lg border border-indigo-500/20 shadow-indigo-500/5">
              <span className="block text-xs font-semibold text-indigo-400 mb-2 uppercase tracking-wide">Output (Base64 Encoded)</span>
              <code className="text-sm font-mono text-zinc-300 break-all select-all block">SGVsbG8gV29ybGQhIFdlbGNvbWUgdG8gUXVpY2tEZXZUb29sc0h1Yi4=</code>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Is Base64 an encryption method?</h3>
              <p className="text-zinc-400">Not at all! Many junior engineers confuse Base64 as an encryption utility because of the convoluted output. It is purely an <strong>encoding method</strong>. Encoding rearranges data into another format for transportability. It contains zero cryptographic security.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Why does my Base64 string end with '='?</h3>
              <p className="text-zinc-400">The equals sign (`=`) found at the end of some Base64 strings serves specifically as a padding character. If the byte length of your input wasn't evenly divisible by three, the encoder injects these equals signs to standardize the character block structure. </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Does this support UTF-8 special characters?</h3>
              <p className="text-zinc-400">Yes! The QuickDevToolsHub built-in Base64 functionality wraps standard JS encoders to support emojis, foreign languages, and dynamic special characters identically as they exist natively through UTF-8 escaping functions natively operating locally.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
