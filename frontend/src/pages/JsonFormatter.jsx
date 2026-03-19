import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { usePersistentState } from "../hooks/usePersistentState";
import { Code, AlertCircle } from "lucide-react";

export function JsonFormatter() {
  useSeo("Online JSON Formatter - QuickDevToolsHub", "Format, prettify, and validate JSON code online for free. Clean up your raw JSON into a readable, highlighted format instantly.");
  
  const [input, setInput] = usePersistentState("tool_json_formatter_input", "");
  const [output, setOutput] = useState("");
  const [error, setError] = useState(null);

  const formatJson = () => {
    setError(null);
    if (!input.trim()) {
      setOutput("");
      return;
    }
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch {
      setError("Invalid JSON format");
      setOutput("");
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-6">
      <div className="space-y-4 text-center pb-6 border-b border-zinc-900/50">
        <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 flex items-center justify-center gap-3">
          <Code className="h-10 w-10 text-indigo-400 inline-block align-bottom" /> JSON Formatter Online
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
          Format and validate JSON instantly with this free online JSON formatter tool. Paste your raw, unformatted JSON data to automatically check for syntax errors and beautify it with proper indentation. Built for speed and accuracy.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-zinc-300">Raw Input</label>
            <button 
              onClick={formatJson}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/10 rounded-md text-sm font-semibold transition-transform active:scale-95"
            >
              Format JSON
            </button>
          </div>
          <textarea
            className="w-full h-[500px] bg-zinc-900 border border-zinc-800 rounded-lg p-4 font-mono text-sm text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-y transition-shadow"
            placeholder="Paste your JSON here..."
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError(null);
            }}
            spellCheck={false}
          />
          {error && (
            <div className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 p-3 rounded-md border border-red-500/20">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-zinc-300">Formatted Output</label>
            <CopyButton textToCopy={output} variant="outline" disabled={!output} />
          </div>
          <textarea
            className="w-full h-[500px] bg-zinc-950 border border-zinc-800 rounded-lg p-4 font-mono text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-y"
            readOnly
            value={output}
            placeholder="Formatted output will appear here..."
            spellCheck={false}
          />
        </div>
      </div>

      {/* SEO Content Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 space-y-12">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">What is the JSON Formatter Online?</h2>
          <p className="text-zinc-400 leading-relaxed">
            The JSON Formatter Online is a completely free developer tool designed to make viewing, writing, and debugging JSON (JavaScript Object Notation) data effortless. Often, servers and APIs return JSON data continuously without line breaks or spaces, known as "minified" JSON, to save bandwidth.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            While minified JSON is great for machines, it is notoriously difficult for humans to read. Our JSON Formatter instantly parses your minified or unformatted JSON strings and outputs a beautified, cleanly indented version. It doubles as a validation tool, meaning if you miss a comma or quote, the tool immediately flags the invalid JSON format so you can fix your syntax errors before pushing to production.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">How to Use the JSON Formatter</h2>
          <ul className="list-decimal list-inside space-y-2 text-zinc-400">
            <li>Copy your raw, unformatted, or minified JSON from your API response, log file, or editor.</li>
            <li>Paste the text into the <strong>Raw Input</strong> panel on the left.</li>
            <li>Click the <strong className="text-indigo-400">Format JSON</strong> button above the input.</li>
            <li>If the JSON is valid, the <strong>Formatted Output</strong> panel will display the beautified result.</li>
            <li>Click the copy button on the right to instantly copy the formatted JSON to your clipboard.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">JSON Formatting Example</h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            See the difference our tool makes. Look at the raw string versus the cleanly readable output:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-800">
              <span className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wide">Input (Minified)</span>
              <code className="text-sm font-mono text-zinc-300 break-all">
                {"{\"status\":200,\"data\":{\"user_id\":42,\"premium\":true,\"roles\":[\"admin\",\"editor\"]}}"}
              </code>
            </div>
            <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-800">
              <span className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wide">Output (Formatted)</span>
              <pre className="text-sm font-mono text-zinc-300 overflow-x-auto">
{`{
  "status": 200,
  "data": {
    "user_id": 42,
    "premium": true,
    "roles": [
      "admin",
      "editor"
    ]
  }
}`}
              </pre>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Is my JSON data sent to a server?</h3>
              <p className="text-zinc-400">No. QuickDevToolsHub is a completely client-side application. The JSON you input is validated and formatted directly inside your browser. No data is stored, tracked, or sent to any external servers, ensuring maximum privacy and security for your sensitive payloads.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">How do I fix the "Invalid JSON format" error?</h3>
              <p className="text-zinc-400">This error occurs when the text provided cannot be parsed by Javascript's native JSON engine. Ensure that all properties (keys) are enclosed in double quotes <code>"key"</code>, check that you don't have trailing commas at the end of objects or arrays, and verify that your brackets match up correctly.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Can I format nested objects and arrays?</h3>
              <p className="text-zinc-400">Yes! The formatter recursively processes all nested JSON objects, arrays, and standard data types, indenting them uniformly (using spaces) exactly the way modern code editors format documentations.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
