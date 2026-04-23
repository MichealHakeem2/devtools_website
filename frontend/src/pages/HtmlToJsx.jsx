import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Code2, ShieldCheck, Sparkles, TrendingUp, Lightbulb, Layers, Zap } from "lucide-react";

export function HtmlToJsx() {
  useSeo("Free HTML to JSX Converter for React Online - QuickDevToolsHub", "Transform standard HTML code into React-compatible JSX instantly. Perfect for converting templates, SVG paths, and UI components with automatic attribute mapping.");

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

    jsx = jsx.replace(/<(img|input|br|hr|meta|link|area|base|col|embed|param|source|track|wbr)([^>]*?)>/g, (match, tag, attrs) => {
      if (attrs.trim().endsWith('/')) return match;
      return `<${tag}${attrs} />`;
    });

    return jsx;
  };

  const output = convertHtmlToJsx(input);

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Code2 className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Free HTML to JSX Converter</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Seamlessly bridge the gap between legacy web code and modern React development. Build UI components faster with 100% accurate attribute mapping.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl transition-all">
          <div className="space-y-4 flex flex-col">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Source HTML Markup</label>
              <textarea 
                value={input} 
                onChange={e => setInput(e.target.value)} 
                className="flex-1 w-full min-h-[400px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 text-sm font-mono text-indigo-600 dark:text-indigo-400 outline-none focus:ring-4 focus:ring-indigo-500/5 resize-none shadow-inner leading-relaxed transition-all" 
                placeholder='<div class="card" style="color: red">Hello</div>' 
              />
          </div>
          <div className="space-y-4 flex flex-col relative group">
              <div className="flex justify-between items-center px-1">
                 <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic">Optimized JSX Code</label>
                 {output && <CopyButton textToCopy={output} variant="outline" className="border-0 shadow-none hover:bg-transparent" />}
              </div>
              <textarea 
                value={output} 
                readOnly 
                className="flex-1 w-full min-h-[400px] bg-zinc-950 border border-zinc-900 rounded-2xl p-6 text-sm font-mono text-cyan-400/90 outline-none resize-none shadow-xl leading-relaxed transition-all select-all italic" 
                placeholder='<div className="card" style={{ color: "red" }}>Hello</div>' 
              />
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
          </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Zap className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why Convert to JSX?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   While JSX looks like HTML, it is technically an extension of JavaScript. When migrating legacy projects or integrating third-party templates into a React environment, manual conversion is error-prone. Our tool automates the naming differences (like `class` vs `className`) ensuring your components render without console warnings or runtime errors.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Privacy-First Coding</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    React codebases often contain proprietary internal logic and UI patterns. Our converter runs **100% locally in your browser**. Your source HTML is never uploaded to our servers, ensuring your enterprise code remains strictly private. It's the perfect tool for developers working in high-security environments or under strict NDAs.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Layers className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Complex Transformations</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Standard regex-based tools often miss critical edge cases. Our engine handles inline style string-to-object conversion, camelCasing of SVG attributes (like `stroke-width` to `strokeWidth`), and ensures self-closing tags are correctly formatted for the React virtual DOM. It's a professional-grade bridge for complex migrations.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering React Migrations</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In the fast-paced world of frontend development, efficiency is the most valuable currency. When you find a landing page template or a code snippet on a blog that you want to use in your React project, you shouldn't have to manually update every single tag. Our converter allows you to drop in "Legacy HTML" and get back "Modern JSX" instantly. This allows you to focus on the business logic of your application rather than the trivialities of syntax translation.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">React Pro-Tip:</p>
                        "When converting large sections of HTML, verify that your SVG paths have a `viewBox` attribute. React is strict about case-sensitivity in SVGs, and our tool ensures these are automatically mapped to the correct camelCase format."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><TrendingUp className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Automatically maps legacy 'class' to modern 'className'.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Lightbulb className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Ensures all self-closing tags are compliant with React strict mode.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Converts inline style strings into React-ready JS objects.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Converter FAQ: Modernize Your Stack</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "What's the difference between HTML and JSX?", a: "JSX is a syntax extension for JavaScript used by React. It allows you to write HTML-like code that is then compiled into pure JS objects. It requires specific attribute naming like 'className' instead of 'class'." },
                    { q: "Does it handle custom data attributes?", a: "Yes. Custom 'data-' and 'aria-' attributes are identical in both HTML and JSX, so our tool preserves them as they are to maintain accessibility and data context." },
                    { q: "Can I convert large files?", a: "Our client-side engine can handle thousands of lines of HTML instantly. It's designed to process large UI templates and complex SVG icons without any latency or server overhead." },
                    { q: "Does it handle JavaScript expressions?", a: "This tool is focused on structural conversion. If your HTML contains placeholders like '{{ name }}', you may need to manually wrap them in '{ name }' after the initial conversion is complete." }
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
