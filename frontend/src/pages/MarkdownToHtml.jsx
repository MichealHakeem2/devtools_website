import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { FileText } from "lucide-react";

export function MarkdownToHtml() {
  useSeo("Free Markdown to HTML Converter Online - QuickDevToolsHub", "Convert your Markdown text into clean SEO-friendly HTML instantly. Support for headers, bold text, lists, and links for faster web publishing.");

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
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <FileText className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">Markdown to HTML Converter</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Instantly transform your Markdown syntax into semantic, clean HTML. Perfect for blogging platforms, documentation, and web content publishing.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 md:p-8 shadow-xl space-y-6 transition-colors duration-300">
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div className="flex flex-col space-y-3 w-full h-full">
            <label className="font-semibold text-zinc-300 light:text-zinc-700 text-sm px-1 italic">Write Markdown</label>
            <textarea
              className="w-full h-72 md:h-96 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-5 font-mono text-xs md:text-sm text-zinc-200 light:text-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-y transition-all shadow-inner"
              placeholder="# Headline\n\n**Bold Text**\n\n* List Item"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
            />
          </div>

          <div className="flex flex-col space-y-3 w-full h-full">
            <div className="flex justify-between items-center text-sm px-1">
              <label className="font-semibold text-zinc-300 light:text-zinc-700 italic">Resulting HTML Code</label>
              <CopyButton textToCopy={output} variant="outline" disabled={!output} />
            </div>
            <textarea
              className="w-full h-72 md:h-96 bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 rounded-xl p-5 font-mono text-xs md:text-sm text-zinc-100 light:text-zinc-900 focus:outline-none resize-none shadow-inner transition-colors duration-300"
              readOnly
              value={output}
              placeholder="<h1>Headline</h1><p><strong>Bold Text</strong></p>"
            />
          </div>
        </div>
      </div>

      {/* SEO Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">What is Markdown?</h2>
          <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">
            Markdown is a lightweight markup language that allows you to write structured text using plain text formatting. It is human-readable and can be easily converted into <strong>semantic HTML</strong>. Our online converter helps you bridge the gap between simple text and production-ready web code in seconds.
          </p>
        </section>

        <section className="bg-zinc-950 light:bg-zinc-50 border border-zinc-900 light:border-zinc-200 p-8 rounded-2xl transition-colors duration-300">
            <h3 className="text-xl font-bold text-zinc-100 light:text-zinc-800 mb-6 italic">Support & Features of our MD Converter</h3>
            <div className="grid md:grid-cols-3 gap-8">
                <div>
                    <h4 className="font-bold text-zinc-200 light:text-zinc-800 mb-2">Standard Syntax</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-xs">Handles standard CommonMark patterns including headers, emphasis, lists, and links.</p>
                </div>
                <div>
                    <h4 className="font-bold text-zinc-200 light:text-zinc-800 mb-2">Clean HTML</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-xs">Outputs clean, valid HTML tags with no extra boilerplate or CSS classes.</p>
                </div>
                <div>
                     <h4 className="font-bold text-zinc-200 light:text-zinc-800 mb-2">Instant Preview</h4>
                     <p className="text-zinc-400 light:text-zinc-600 text-xs">Dynamic conversion happens in real-time as you type, reducing your workflow duration.</p>
                </div>
            </div>
        </section>

        <section className="space-y-4 pt-10">
            <h3 className="text-xl font-bold text-zinc-100 light:text-zinc-900 underline underline-offset-8 decoration-indigo-500/20">How to use this utility</h3>
            <div className="pl-6 border-l-2 border-indigo-500/30 space-y-4">
                <p className="text-zinc-400 light:text-zinc-600 text-sm line-through decoration-zinc-800">No need for complex plugins or CLI tools.</p>
                <p className="text-zinc-400 light:text-zinc-600 text-sm">Simply paste your Markdown content into the first editor. The HTML structure is generated on the right perfectly. Once complete, copy the code and use it in your website, email, or CMS.</p>
            </div>
        </section>
      </div>
    </div>
  );
}
