import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Eraser, Scissors, Type, RefreshCcw } from "lucide-react";

export function TextCleaner() {
  useSeo("Free Online Text Cleaner - QuickDevToolsHub", "Clean up your text data online. Remove extra spaces, delete duplicate lines, and standardize casing for better data entry.");

  const [input, setInput] = useState("");

  const processText = (action) => {
    let result = input;
    
    switch(action) {
      case "trim-spaces":
        result = result.replace(/[ \t]+/g, ' ').replace(/^ +| +$/gm, '');
        break;
      case "remove-empty-lines":
        result = result.replace(/[\r\n]+/g, '\n').replace(/^\n|\n$/g, '');
        break;
      case "remove-duplicate-lines":
        result = [...new Set(result.split('\n'))].join('\n');
        break;
      case "uppercase":
        result = result.toUpperCase();
        break;
      case "lowercase":
        result = result.toLowerCase();
        break;
      case "titlecase":
        result = result.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase());
        break;
      case "clear":
        result = "";
        break;
      default:
        break;
    }
    
    setInput(result);
  };

  const actionCategories = [
    {
      title: "Spacing & Lines",
      icon: Scissors,
      actions: [
        { id: "trim-spaces", label: "Trim Extra Spaces" },
        { id: "remove-empty-lines", label: "Remove Empty Lines" },
        { id: "remove-duplicate-lines", label: "Remove Duplicate Lines" },
      ]
    },
    {
      title: "Text Casing",
      icon: Type,
      actions: [
        { id: "uppercase", label: "UPPERCASE" },
        { id: "lowercase", label: "lowercase" },
        { id: "titlecase", label: "Title Case" },
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Eraser className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100">Free Online Text Cleaner Tool</h1>
          <p className="text-zinc-400 max-w-3xl leading-relaxed text-sm md:text-base">
            Format, organize, and sanitize dirty text instantly. Bulk trim messy white-spacing, strip out empty paragraphs and duplicated rows, or completely swap between upper and lower cases. Your text remains entirely local within your browser window.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,280px] gap-8 items-start">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl shadow-xl p-5 flex flex-col space-y-4 h-full">
          <div className="flex justify-between items-center text-sm px-2">
             <span className="font-semibold text-zinc-300">Text Content Input</span>
             <CopyButton textToCopy={input} variant="outline" disabled={!input} className="shadow-sm" />
          </div>
          <textarea
             className="w-full flex-1 min-h-[500px] lg:min-h-[600px] bg-zinc-950 border border-zinc-800 rounded-xl p-6 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 resize-y transition-shadow shadow-inner leading-relaxed"
             placeholder="Paste your unformatted, messy text directly here to begin cleaning..."
             value={input}
             onChange={(e) => setInput(e.target.value)}
          />
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 flex justify-between px-4 text-xs font-medium text-zinc-400">
             <span><strong className="text-zinc-200">{input.length}</strong> characters</span>
             <span><strong className="text-zinc-200">{input.split(/\s+/).filter(w => w.length > 0).length}</strong> words</span>
             <span><strong className="text-zinc-200">{input ? input.split('\n').length : 0}</strong> lines</span>
          </div>
        </div>

        <div className="sticky top-24 space-y-8 bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800/80">
           {actionCategories.map((cat, idx) => (
             <div key={idx} className="space-y-4">
               <h3 className="font-bold text-zinc-200 flex items-center gap-2 border-b border-zinc-800 pb-3 text-sm tracking-wide">
                 <cat.icon className="h-4 w-4 text-indigo-400" /> {cat.title}
               </h3>
               <div className="flex flex-col gap-2.5">
                 {cat.actions.map(action => (
                    <button
                      key={action.id}
                      onClick={() => processText(action.id)}
                      className="px-4 py-2.5 rounded-lg text-sm font-semibold transition-all text-left border bg-zinc-950 border-zinc-800 text-zinc-300 shadow-sm hover:shadow-indigo-500/10 hover:border-indigo-500/30 hover:bg-zinc-800 hover:text-indigo-300 hover:translate-x-1"
                    >
                      {action.label}
                    </button>
                 ))}
               </div>
             </div>
           ))}

           <div className="pt-4 border-t border-zinc-800">
             <button
                onClick={() => processText("clear")}
                disabled={!input}
                className="w-full px-4 py-3 rounded-xl text-sm font-bold transition-all text-center border disabled:opacity-50 disabled:cursor-not-allowed bg-red-500/10 text-red-500 border-red-500/20 shadow-sm hover:shadow-red-500/10 hover:bg-red-500/20 flex justify-center items-center gap-2"
              >
                <RefreshCcw className="h-4 w-4" /> Start Over
              </button>
           </div>
        </div>
      </div>

      {/* SEO Content Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 space-y-12">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">What is the Text Cleaner Tool?</h2>
          <p className="text-zinc-400 leading-relaxed">
            The Text Cleaner Online tool is a powerful utility designed to help copywriters, developers, and researchers sanitize unformatted data rapidly. Often when copying paragraphs from unformatted documents, PDFs, and code editors, hidden characters, empty blank spaces, or duplicated entries bloat the data and complicate basic data processing.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            By analyzing the text immediately inside your browser without uploading your content to an external database, our tool exposes spacing, length, word counts, and line numbers automatically. Then via simple bulk processing macros—from uppercase restructuring to duplicate line eradication—your text formatting corrects immediately.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">How to Use the Text Formatting Hooks</h2>
          <ul className="list-decimal list-inside space-y-2 text-zinc-400">
            <li>Paste your raw text or clipboard document directly into the primary <strong className="text-zinc-200">Text Content Input</strong> box acting as an editor.</li>
            <li>Observe your data layout counts update automatically for <strong className="text-zinc-200">total characters, total words, and total lines</strong> below the element.</li>
            <li>In the "Quick Actions" panel positioned on the right-hand panel, select your required transformation—such as <strong className="text-indigo-400">Remove Empty Lines</strong> or <strong className="text-indigo-400">Title Case</strong> formatting.</li>
            <li>Your modifications run dynamically against the current string, meaning modifications can be stacked sequentially. Finally, click the copy button inside the input block when satisfied!</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">Use Cases & Example Operations</h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            If you paste dozens of messy rows into the tool and select <strong>Remove Duplicate Lines</strong>, your output dramatically simplifies automatically utilizing `[..new Set(input)]` logic algorithmically.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-800 shadow-sm">
              <span className="block text-xs font-semibold text-zinc-500 mb-2 uppercase tracking-wide">Input (Duplicated)</span>
              <pre className="text-sm font-mono text-zinc-300 leading-tight">
{`Item One
Item Two
Item One
Item Three
Item Two`}
              </pre>
            </div>
            <div className="bg-zinc-950 p-4 rounded-lg border border-indigo-500/20 shadow-indigo-500/5">
              <span className="block text-xs font-semibold text-indigo-400 mb-2 uppercase tracking-wide">Output (Cleaned)</span>
              <pre className="text-sm font-mono text-zinc-300 leading-tight">
{`Item One
Item Two
Item Three`}
              </pre>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Can I process extremely large texts?</h3>
              <p className="text-zinc-400">Absolutely! Because the Text Formatting Tool uses standard Web APIs running natively inside your processor via React optimizations, formatting entire essays or log dumps occurs instantaneously.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">How does the "Trim Spaces" action work?</h3>
              <p className="text-zinc-400">The "Trim Spaces" option utilizes JavaScript Regular Expressions (<code>RegEx</code>) to completely eliminate all leading whitespace on the beginning/ends of paragraphs, while shrinking any doubled internal paragraph spaces down to a singular space format seamlessly.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
