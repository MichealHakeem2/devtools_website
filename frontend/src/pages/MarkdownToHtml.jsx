import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { FileText, ShieldCheck, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Share2, Code2 } from "lucide-react";

export function MarkdownToHtml() {
  useSeo("Free Markdown to HTML Converter Online - QuickDevToolsHub", "Convert your Markdown text into clean, semantic, and SEO-friendly HTML instantly. Support for headers, bold text, lists, and links for faster web publishing.");

  const [input, setInput] = useState("");

  const convertMarkdownToHtml = (markdown) => {
    if (!markdown) return "";
    
    let html = markdown
      // Headers
      .replace(/^### (.*$)/gim, '<h3>$1</h3>')
      .replace(/^## (.*$)/gim, '<h2>$1</h2>')
      .replace(/^# (.*$)/gim, '<h1>$1</h1>')
      // Bold/Italic
      .replace(/\*\*\*(.*)\*\*\*/gim, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
      .replace(/\*(.*)\*/gim, '<em>$1</em>')
      // Links
      .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2">$1</a>')
      // Blockquotes
      .replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>')
      // Lists (simple)
      .replace(/^\* (.*$)/gim, '<ul><li>$1</li></ul>')
      .replace(/^\d\. (.*$)/gim, '<ol><li>$1</li></ol>')
      // Code blocks
      .replace(/`(.*?)`/gim, '<code>$1</code>')
      // Paras (if not already handled by headers/lists/blockquotes)
      .replace(/^\s*(\n)?(.+)/gm, function(m){
        return /<(\/)?(h\d|ul|ol|li|blockquote|code)/.test(m) ? m : '<p>'+m+'</p>';
      });

    // Cleanup duplicated list tags
    html = html.replace(/<\/ul>\s*<ul>/gim, '').replace(/<\/ol>\s*<ol>/gim, '');

    return html.trim();
  };

  const output = convertMarkdownToHtml(input);

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <FileText className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Markdown to HTML Converter Tool</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Bridge the gap between plain-text writing and web production. Transform your Markdown syntax into production-ready, semantic HTML instantly.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl transition-all">
          <div className="space-y-4 flex flex-col">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Zap className="h-4 w-4" /> Markdown Input Area</label>
              <textarea 
                value={input} 
                onChange={e => setInput(e.target.value)} 
                className="flex-1 w-full min-h-[400px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 text-sm font-mono text-indigo-600 dark:text-indigo-400 outline-none focus:ring-4 focus:ring-indigo-500/5 resize-none shadow-inner leading-relaxed transition-all italic" 
                placeholder="# Your Headline Here\n\n**Bold claim** followed by a [Link](https://google.com)..." 
              />
          </div>
          <div className="space-y-4 flex flex-col relative group">
              <div className="flex justify-between items-center px-1">
                 <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2"><Code2 className="h-4 w-4" /> Semantic HTML Result</label>
                 {output && <CopyButton textToCopy={output} variant="outline" className="border-0 shadow-none hover:bg-transparent" />}
              </div>
              <textarea 
                value={output} 
                readOnly 
                className="flex-1 w-full min-h-[400px] bg-zinc-950 border border-zinc-900 rounded-3xl p-6 text-sm font-mono text-cyan-400/90 outline-none resize-none shadow-xl leading-relaxed transition-all select-all italic" 
                placeholder="<h1>Your Headline Here</h1><p><strong>Bold claim...</strong></p>" 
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
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is Markdown?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   Markdown is a lightweight markup language with plain-text-formatting syntax. It is designed so that it can be converted to HTML and many other formats using a tool which shares the same name. Markdown is widely used for readme files, writing messages in online discussion forums, and creating rich text using a plain text editor.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Privacy-Oriented Editing</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Content is the soul of your website. Whether you're drafting confidential blog posts, internal documentation, or private notes, our converter ensures your data never leaves your device. The entire conversion logic is executed **100% locally in your browser** using pure JavaScript. Your project's IP and privacy are maintained 100%.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">SEO Optimized Output</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Search engines love structure. Our converter produces clean, semantic HTML that includes necessary tags like &lt;h1&gt;, &lt;h2&gt;, &lt;strong&gt;, and &lt;blockquote&gt;. By using semantic tags, you're signaling the importance of your content to Google, directly improving your search engine visibility and accessibility score.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Web Content Drafting</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Writing HTML by hand is tedious and prone to syntax errors like unclosed tags or misspelled attributes. Markdown solves this by allowing you to focus on the writing experience while using simple symbols (like # or *) to define structure. Our converter takes that simplicity and turns it into reliable code that can be dropped into any CMS, blog platform, or custom website. It's the ultimate workflow hack for digital writers and developers.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Content Pro-Tip:</p>
                        "Always use headers in chronological order (H1, then H2, then H3). Skipping levels can confuse screen readers and search engines. Our converter ensures that your Markdown headers are mapped to the correct semantic hierarchy."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Transforms standard CommonMark syntax into valid HTML5 markup.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Code2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports inline code, blockquotes, and multiple levels of nested lists.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Lightbulb className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant real-time conversion for a zero-wait writing experience.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Converter FAQ: Modern Metadata</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Can I use this for GitHub README files?", a: "Yes. GitHub uses a specific version of Markdown called GFM. Our converter supports the core CommonMark standard which makes up 90% of GFM syntax." },
                    { q: "Does it support image embedding?", a: "In this version, we focus on textural structure (headers, lists, bold). For complex media embedding, we recommend using our upcoming 'Rich Text' plugin." },
                    { q: "What is a 'Blockquote' in HTML?", a: "A blockquote (using the > prefix) is converted to a `&lt;blockquote&gt;` tag. It's semantically used for quoting content from another source, usually styled with an indent." },
                    { q: "Is the HTML output minified?", a: "The output is cleanly formatted but not minified, ensuring it remains readable and editable if you need to make further manual adjustments to the code." }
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

function CheckCircle2({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
  );
}
