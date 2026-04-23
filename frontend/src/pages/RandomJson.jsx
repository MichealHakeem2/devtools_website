import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Dice5, Wand2, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Binary, Code2, RefreshCcw, Box, UserCheck } from "lucide-react";

export function RandomJson() {
  useSeo("Free Random JSON Mock Data Generator Online - QuickDevToolsHub", "Generate random JSON mock data effortlessly. Create sample datasets with names, emails, IDs, and custom fields for API testing and frontend development with 100% private client-side processing.");

  const [count, setCount] = useState(5);
  const [output, setOutput] = useState("");

  const generateData = () => {
    const firstNames = ["James", "Mary", "Robert", "Patricia", "John", "Jennifer", "Michael", "Linda", "William", "Elizabeth"];
    const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"];
    const roles = ["admin", "user", "editor", "guest", "moderator"];
    
    const data = Array.from({ length: count }, () => {
      const first = firstNames[Math.floor(Math.random() * firstNames.length)];
      const last = lastNames[Math.floor(Math.random() * lastNames.length)];
      return {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        name: `${first} ${last}`,
        email: `${first.toLowerCase()}.${last.toLowerCase()}@example.dev`,
        active: Math.random() > 0.3,
        role: roles[Math.floor(Math.random() * roles.length)],
        metadata: {
           loginCount: Math.floor(Math.random() * 100),
           lastIP: `192.168.1.${Math.floor(Math.random() * 255)}`
        },
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString()
      };
    });
    setOutput(JSON.stringify(data, null, 2));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Dice5 className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Random JSON Mock Generator</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Instantly populate your frontend with realistic dummy data. Perfect for UI prototyping, API load testing, and database seed generation with Zero-latency browser logic.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-12 shadow-2xl transition-all space-y-10 group/generator">
        <div className="flex flex-col md:flex-row items-end gap-10 pb-10 border-b border-zinc-100 dark:border-zinc-800 transition-colors">
            <div className="space-y-6 w-full md:w-auto flex-1">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2">Dataset Object Count</label>
                  <span className="text-indigo-500 font-black italic text-lg">{count} Items</span>
                </div>
                <input
                    type="range" min="1" max="100" step="1"
                    className="w-full h-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    value={count}
                    onChange={(e) => setCount(parseInt(e.target.value))}
                />
            </div>
            
            <button
                onClick={generateData}
                className="w-full md:w-auto h-16 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[11px] uppercase tracking-widest px-12 rounded-2xl transition-all shadow-xl active:scale-95 group flex items-center justify-center gap-3"
            >
                <Wand2 className="h-5 w-5 group-hover:rotate-12 transition-transform" /> Manifest Random JSON
            </button>
        </div>

        <div className="pt-6 space-y-6 relative">
           <div className="flex justify-between items-center px-1 italic">
              <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2"><Box className="h-4 w-4" /> Synthesized JSON Output</span>
              <CopyButton textToCopy={output} variant="outline" className="border-0 shadow-none hover:bg-transparent" disabled={!output} />
           </div>
           <div className="w-full min-h-[500px] bg-zinc-950 border border-zinc-900 rounded-[2.5rem] p-10 font-mono text-sm text-cyan-400 shadow-2xl relative overflow-hidden transition-all italic flex items-center justify-center">
              <div className="absolute top-0 right-0 p-8 opacity-5 scale-150 rotate-12 group-hover/generator:rotate-[360deg] transition-transform duration-[2s] pointer-events-none"><Sparkles className="h-20 w-20 text-indigo-500" /></div>
              <pre className="w-full max-h-[600px] overflow-y-auto whitespace-pre-wrap break-all select-all leading-relaxed custom-scrollbar">
                <code>{output || "// Your mock dataset will manifest here..."}</code>
              </pre>
           </div>
           <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl transition-colors pointer-events-none"></div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <UserCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why Mock Data?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   The bottleneck in modern frontend development is often waiting for the backend API or database to be ready. By using a Random JSON Data Generator, you can decouple your development cycle. Creating realistic mock datasets allows you to build, style, and test complex UI components like tables, search filters, and profile dashboards instantly.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Realistic Prototyping</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Generic placeholder text like "Lorem Ipsum" doesn't reflect the true constraints of a UI. Our tool generates realistic names, ISO-compliant dates, and valid email structures. This helps you identify layout issues such as text wrapping, date formatting bugs, and list pagination performance early in the design phase.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Zap className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">100% Client-Side Privacy</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Privacy is a core pillar of QuickDevToolsHub. Even though our tool generates synthetic data, the logic itself runs **entirely in your local browser instance**. This ensures that no data generation patterns or request parameters are ever transmitted to our servers, providing absolute confidentiality for your software engineering workflows.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering UI Development</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In the landscape of modern full-stack development, the "API First" approach is standard, but the "Mock First" approach is faster. By generating large arrays of JSON objects, you can stress-test React tables, verify Redux state management, and audit your CSS Grid responsiveness with hundreds of data points in seconds. Our tool helps you simulate diverse data states—from empty lists to massive datasets—ensuring that your application remains performant and visually consistent regardless of the data payload. It's a vital utility for startups, enterprise developers, and QA engineers who need high-velocity testing without the overhead of a real database.
                    </p>
                    <div className="p-10 bg-white dark:bg-zinc-900 rounded-[3rem] border border-zinc-200 dark:border-zinc-800 shadow-xl relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Code2 className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Development Pro-Tip:</p>
                        "When testing frontend performance, use our generator to create 50+ items. This allows you to audit your infinite scroll logic or virtualization libraries (like react-window) more effectively than testing with just 2 or 3 static objects."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Generates realistic user objects with unique IDs and metadata.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Binary className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports nested objects, arrays, and standard ISO date formats.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><RefreshCcw className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instantly generate up to 100 items with zero server-side latency.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Mock Data FAQ: Industry Standards</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Is the generated data real?", a: "No. All names, emails, and IDs are synthetically generated for testing purposes and do not represent real people or systems." },
                    { q: "Can I use this for API load testing?", a: "Yes. Creating large JSON arrays is perfect for testing how your API handles high-volume POST or PUT requests in a local environment." },
                    { q: "What format is the mock data in?", a: "The output is a standard JSON array of objects, compatible with all modern programming languages and web frameworks." },
                    { q: "Is this tool free for heavy use?", a: "Absolutely. Since all generation happens locally in your browser, there are no limits on how much mock data you can create." }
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
