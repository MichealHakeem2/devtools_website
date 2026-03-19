import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Code2 } from "lucide-react";

export function HtmlToJsx() {
  useSeo("HTML to JSX Converter Online - QuickDevToolsHub", "Transform standard HTML code into React-compatible JSX instantly. Perfect for converting templates, SVG paths, and UI components.");

  const [input, setInput] = useState("");

  const convertHtmlToJsx = (html) => {
    if (!html) return "";
    
    let jsx = html
      .replace(/class=/g, 'className=')
      .replace(/for=/g, 'htmlFor=')
      .replace(/tabindex=/g, 'tabIndex=')
      .replace(/onclick=/g, 'onClick=')
      .replace(/onchange=/g, 'onChange=')
      .replace(/onsubmit=/g, 'onSubmit=')
      .replace(/readonly=/g, 'readOnly=')
      .replace(/maxlength=/g, 'maxLength=')
      .replace(/autofocus=/g, 'autoFocus=')
      .replace(/autocomplete=/g, 'autoComplete=')
      .replace(/srcset=/g, 'srcSet=')
      .replace(/crossorigin=/g, 'crossOrigin=')
      .replace(/contenteditable=/g, 'contentEditable=')
      .replace(/spellcheck=/g, 'spellCheck=');

    // Replace style attributes: style="color: red; background-color: blue" -> style={{color: "red", backgroundColor: "blue"}}
    jsx = jsx.replace(/style="([^"]*)"/g, (match, styleString) => {
      const styleObject = styleString.split(';').filter(s => s.trim()).map(s => {
        const parts = s.split(':');
        if (parts.length < 2) return '';
        const key = parts[0].trim();
        const value = parts.slice(1).join(':').trim();
        const camelKey = key.replace(/-([a-z])/g, (m, char) => char.toUpperCase());
        return `${camelKey}: "${value}"`;
      }).filter(s => s).join(', ');
      return `style={{ ${styleObject} }}`;
    });

    // Handle self-closing tags like <img ...>, <input ...>, <br>, <hr>
    jsx = jsx.replace(/<(img|input|br|hr|meta|link|area|base|col|embed|param|source|track|wbr)([^>]*?)>/g, (match, tag, attrs) => {
      if (attrs.trim().endsWith('/')) return match;
      return `<${tag}${attrs} />`;
    });

    return jsx;
  };

  const output = convertHtmlToJsx(input);

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Code2 className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">HTML to JSX Converter</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Easily convert raw HTML into React/JSX code. Automatically handles attributes like <code>className</code>, <code>htmlFor</code>, and inline style conversions for seamless component builds.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 md:p-8 shadow-xl space-y-6 transition-colors duration-300">
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div className="flex flex-col space-y-3 w-full h-full">
            <label className="font-semibold text-zinc-300 light:text-zinc-700 text-sm px-1 italic">Source HTML Code</label>
            <textarea
              className="w-full h-72 md:h-96 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-5 font-mono text-xs md:text-sm text-zinc-200 light:text-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-y transition-all shadow-inner"
              placeholder='<div class="header" style="color: red">Hello</div>'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="flex flex-col space-y-3 w-full h-full">
            <div className="flex justify-between items-center text-sm px-1">
              <label className="font-semibold text-zinc-300 light:text-zinc-700 italic">Resulting JSX React</label>
              <CopyButton textToCopy={output} variant="outline" disabled={!output} />
            </div>
            <textarea
              className="w-full h-72 md:h-96 bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 rounded-xl p-5 font-mono text-xs md:text-sm text-zinc-100 light:text-zinc-900 focus:outline-none resize-none shadow-inner transition-colors duration-300"
              readOnly
              value={output}
              placeholder='<div className="header" style={{ color: "red" }}>Hello</div>'
            />
          </div>
        </div>
      </div>

      {/* SEO Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">Online HTML to JSX Transformations</h2>
          <h3 className="text-xl font-bold text-zinc-200 light:text-zinc-800">Why convert your code?</h3>
          <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">
            Converting <strong>standard HTML</strong> into <strong>JSX</strong> is a recurring task for React developers. Differences like <code>class</code> vs <code>className</code> or <code>onclick</code> vs <code>onClick</code> are tedious to change manually. Our utility automates this, including the transformation of inline CSS styles into the React <strong>style object format</strong>.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900 underline underline-offset-8 decoration-indigo-500/20 uppercase tracking-tighter">Usage Workflow</h2>
          <p className="text-zinc-400 light:text-zinc-600 font-mono text-xs bg-zinc-950 light:bg-zinc-100 p-4 rounded-lg border border-zinc-900 light:border-zinc-200 transition-colors duration-300">
            1. Copy the HTML from your legacy project.<br/>
            2. Paste it into the left editor.<br/>
            3. The React-ready JSX code will be generated on the right.<br/>
            4. Click Copy and drop it into your component file.
          </p>
        </section>

        <section className="bg-zinc-900 light:bg-zinc-50 p-8 rounded-2xl border border-zinc-800 light:border-zinc-200 transition-colors duration-300">
            <h3 className="text-xl font-bold text-zinc-100 light:text-zinc-800 mb-6">Frequently Asked Questions (FAQ)</h3>
            <div className="space-y-8">
                <div>
                    <h4 className="font-bold text-zinc-200 light:text-zinc-800">Does it handle SVGs?</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-sm">Absolutely. It converts camelCase attributes like <code>stroke-width</code> into <code>strokeWidth</code>, which is required for SVGs in React.</p>
                </div>
                <div>
                    <h4 className="font-bold text-zinc-200 light:text-zinc-800">Is my code safe?</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-sm">Everything happens local to your browser. We never transmit your code snippets to our servers. Your project's privacy is maintained 100%.</p>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
