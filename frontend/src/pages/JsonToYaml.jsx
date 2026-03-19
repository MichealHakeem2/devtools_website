import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { FileCode, ArrowRightLeft, AlertCircle } from "lucide-react";
import yaml from "js-yaml";

export function JsonToYaml() {
  useSeo("Online JSON to YAML Converter - QuickDevToolsHub", "Convert JSON data to YAML format instantly. Clean, accurate, and secure online transformation with support for nested objects and arrays.");

  const [input, setInput] = useState("");

  const getYamlOutput = () => {
    if (!input.trim()) return { output: "", error: null };
    try {
      const parsedJson = JSON.parse(input);
      return { output: yaml.dump(parsedJson, { indent: 2 }), error: null };
    } catch {
      return { output: "", error: "Invalid JSON format. Please check your syntax." };
    }
  };

  const { output, error } = getYamlOutput();

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <FileCode className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">JSON to YAML Converter</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Easily transform JSON objects into clean YAML strings. Essential for DevOps engineers, Kubernetes configurations, and application settings.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-6 md:p-10 shadow-2xl transition-colors duration-300">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="flex flex-col space-y-4 h-full">
            <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest px-1">Source JSON</label>
            <textarea
              className="flex-1 w-full min-h-[400px] bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 font-mono text-sm text-zinc-200 light:text-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner transition-all"
              placeholder='{ "name": "QuickDevToolsHub", "version": 1.0 }'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="flex flex-col space-y-4 h-full">
            <div className="flex justify-between items-center text-sm px-1 italic">
              <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Target YAML</label>
              <CopyButton textToCopy={output} variant="outline" disabled={!output} />
            </div>
            <textarea
              className="flex-1 w-full min-h-[400px] bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 font-mono text-sm text-zinc-100 light:text-zinc-900 focus:outline-none resize-none shadow-inner transition-colors duration-300"
              readOnly
              value={output}
              placeholder="name: QuickDevToolsHub\nversion: 1.0"
            />
          </div>
        </div>

        {error && (
            <div className="mt-6 flex items-center gap-2 text-red-500 text-sm font-medium bg-red-500/10 p-4 rounded-xl border border-red-500/20 animate-in slide-in-from-top-2">
              <AlertCircle className="h-5 w-5" />
              {error}
            </div>
        )}
      </div>

      {/* SEO Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">Why use YAML instead of JSON?</h2>
          <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">
            While JSON is the standard for <strong>API communications</strong>, YAML is favored for <strong>configuration files</strong> (like Docker, Kubernetes, and GitHub Actions) because it is more human-readable and supports comments. Our tool helps developers quickly transition between these two formats without manual errors.
          </p>
        </section>

        <section className="bg-zinc-950 light:bg-zinc-100 border border-zinc-900 light:border-zinc-200 p-8 rounded-2xl transition-colors duration-300">
            <h3 className="text-lg font-bold text-zinc-200 light:text-zinc-800 mb-4 uppercase tracking-tighter">Key Features</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div>
                   <h4 className="font-bold text-zinc-300 light:text-zinc-700 text-xs mb-2 italic underline decoration-indigo-500/30">Auto-Formatting</h4>
                   <p className="text-zinc-400 light:text-zinc-600 text-xs">Instantly prettifies the YAML output with standard 2-space indentation.</p>
                </div>
                <div>
                    <h4 className="font-bold text-zinc-300 light:text-zinc-700 text-xs mb-2 italic underline decoration-indigo-500/30">Security Layers</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-xs">No cookies or tracking. Your data stays in the browser window.</p>
                </div>
                <div>
                     <h4 className="font-bold text-zinc-300 light:text-zinc-700 text-xs mb-2 italic underline decoration-indigo-500/30">Cross-Platform</h4>
                     <p className="text-zinc-400 light:text-zinc-600 text-xs">Works on mobile and desktop browsers with reactive responsiveness.</p>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
