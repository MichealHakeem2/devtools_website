import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Gauge, Plus, Trash2, ShieldAlert, Sparkles, Terminal } from "lucide-react";

export function RobotsTxtGenerator() {
  useSeo("Free Robots.txt Generator Online - QuickDevToolsHub", "Control search engine crawlers with an optimized robots.txt file. Generate direct instructions for bots like Googlebot to index or block specific paths on your website.");

  const [sitemap, setSitemap] = useState("");
  const [delay, setDelay] = useState("");
  const [rules, setRules] = useState([{ bot: "Googlebot", action: "allow", path: "/" }]);
  const [output, setOutput] = useState("");

  const addRule = () => setRules([...rules, { bot: "*", action: "disallow", path: "/admin/" }]);
  const removeRule = (idx) => setRules(rules.filter((_, i) => i !== idx));
  const updateRule = (idx, field, val) => {
    const newRules = [...rules];
    newRules[idx][field] = val;
    setRules(newRules);
  };

  const generate = () => {
    let res = "";
    if (delay) res += `Crawl-delay: ${delay}\n`;
    if (sitemap) res += `Sitemap: ${sitemap}\n\n`;
    
    rules.forEach(r => {
      res += `User-agent: ${r.bot}\n${r.action === 'allow' ? 'Allow' : 'Disallow'}: ${r.path}\n\n`;
    });
    setOutput(res.trim());
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-6 px-4">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Terminal className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight">Robots.txt Generator</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold italic">
            Directly control how search engine bots index your website. Block sensitive directories or prioritize important paths with a clean robots.txt.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 space-y-8 shadow-2xl">
          <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Sitemap URL (Optional)</label>
                <input type="text" value={sitemap} onChange={e => setSitemap(e.target.value)} className="w-full h-12 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5" placeholder="https://example.com/sitemap.xml" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Crawl Delay (Seconds)</label>
                <input type="number" value={delay} onChange={e => setDelay(e.target.value)} className="w-full h-12 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5" placeholder="e.g. 5" />
              </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-widest italic border-b border-zinc-100 dark:border-zinc-950 pb-3">Crawler Directives</h3>
            {rules.map((r, i) => (
              <div key={i} className="flex flex-wrap md:flex-nowrap gap-4 items-end animate-in fade-in slide-in-from-left-2 transition-all p-4 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-900 shadow-sm relative group">
                <div className="w-32 space-y-2">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Bot Agent</label>
                  <select value={r.bot} onChange={e => updateRule(i, 'bot', e.target.value)} className="w-full h-11 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 text-[10px] font-black text-zinc-900 dark:text-zinc-100 outline-none appearance-none">
                    <option>*</option><option>Googlebot</option><option>Bingbot</option><option>Slurp</option><option>DuckDuckBot</option><option>Baiduspider</option><option>YandexBot</option>
                  </select>
                </div>
                <div className="w-24 space-y-2">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Action</label>
                  <select value={r.action} onChange={e => updateRule(i, 'action', e.target.value)} className="w-full h-11 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 text-[10px] font-black text-zinc-900 dark:text-zinc-100 outline-none appearance-none">
                    <option value="allow">Allow</option><option value="disallow">Disallow</option>
                  </select>
                </div>
                <div className="flex-1 min-w-[150px] space-y-2">
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Request Path</label>
                  <input type="text" value={r.path} onChange={e => updateRule(i, 'path', e.target.value)} className="w-full h-11 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5" placeholder="/admin/" />
                </div>
                {rules.length > 1 && (
                  <button onClick={() => removeRule(i)} className="p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500/20 transition-all border border-red-500/20 shadow-sm"><Trash2 className="h-4 w-4" /></button>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button onClick={addRule} className="flex-1 h-14 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-500 hover:text-indigo-500 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95">
              <Plus className="h-4 w-4" /> Add Rule Pattern
            </button>
            <button onClick={generate} className="flex-1 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95">
              <Sparkles className="h-4 w-4" /> Create Robots File
            </button>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 flex flex-col shadow-inner relative overflow-hidden group">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-zinc-900 italic">
                <h3 className="font-black flex items-center gap-3 text-zinc-500 uppercase tracking-widest text-[10px] opacity-70">
                  <Terminal className="h-4 w-4" /> Final File Text
                </h3>
                {output && <CopyButton textToCopy={output} variant="outline" />}
            </div>
            <pre className="flex-1 w-full bg-transparent text-xs text-indigo-400 font-mono leading-loose min-h-[400px] outline-none whitespace-pre overflow-x-auto select-all italic p-2 transition-all">
              {output || "# Your generated robots.txt will appear here..."}
            </pre>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-indigo-500/10 transition-colors"></div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (300+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
                <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8">Understanding Robots.txt Protocol</h2>
                <div className="space-y-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    <p>
                        A <code>robots.txt</code> file is a simple text document used by website owners to give instructions to web robots (typically search engine crawlers) about which pages or sections of their site should not be crawled or indexed. It is part of the Robots Exclusion Protocol (REP), a group of web standards that regulate how robots crawl the web and index content.
                    </p>
                    <p>
                        Our Robots.txt Generator allows you to create these instructions visually without having to memorize the complex syntax. Whether you want to block <strong>Googlebot</strong> from sensitive admin directories or prevent <strong>Yandex</strong> from crawling your development folders, our tool simplifies the entire process.
                    </p>
                    <div className="p-6 bg-indigo-500/5 rounded-2xl border border-indigo-500/20 italic shadow-sm hover:shadow-indigo-500/10 transition-shadow">
                        "Properly managing your robots file prevented unnecessary server load and keeps your private directories out of public search snippets." — Web Security Expert.
                    </div>
                </div>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-950 p-8 rounded-[3rem] border border-zinc-200 dark:border-zinc-900 shadow-xl overflow-hidden relative">
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl"></div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-2"><Gauge className="h-5 w-5 text-indigo-500" /> Best Practice Checklist</h3>
                <ul className="space-y-4 text-sm text-zinc-600 dark:text-zinc-400 font-bold tracking-tight">
                    <li className="flex items-start gap-3"><span className="h-2 w-2 rounded-full bg-indigo-500 mt-2 shrink-0" /> Always place robots.txt in the root directory (e.g., example.com/robots.txt).</li>
                    <li className="flex items-start gap-3"><span className="h-2 w-2 rounded-full bg-indigo-500 mt-2 shrink-0" /> Don't use it to hide sensitive data (it's public!). Use password protection instead.</li>
                    <li className="flex items-start gap-3"><span className="h-2 w-2 rounded-full bg-indigo-500 mt-2 shrink-0" /> Link your Sitemap at the top of the file for better crawler discovery.</li>
                    <li className="flex items-start gap-3"><span className="h-2 w-2 rounded-full bg-indigo-500 mt-2 shrink-0" /> Use the wildcard (*) agent cautiously to avoid accidentally blocking your entire site.</li>
                </ul>
            </div>
        </section>

        <section className="bg-zinc-900 text-zinc-300 p-12 rounded-[3.5rem] border border-zinc-800 space-y-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px]"></div>
            <h2 className="text-3xl font-black text-zinc-100 uppercase tracking-tight italic">Direct Search Engine Control</h2>
            <div className="grid md:grid-cols-2 gap-12 text-sm leading-relaxed font-medium">
                <p>
                    Imagine you have a staging subdomain or a `/temp/` folder used for development. If Googlebot finds these URLs, it might index unfinished versions of your content, leading to "Duplicate Content" penalties. By adding a <code>Disallow: /temp/</code> rule, you tell the bots to ignore that folder entirely, preserving your primary site’s SEO health.
                </p>
                <div className="space-y-4">
                    <p className="text-indigo-400 font-bold uppercase tracking-widest text-[10px]">Example Robots Schema:</p>
                    <pre className="p-6 bg-zinc-950 rounded-2xl border border-zinc-800 text-xs font-mono text-zinc-500 shadow-inner">
                        {`User-agent: *
Disallow: /admin/
Disallow: /private/

Sitemap: https://yoursite.com/sitemap.xml`}
                    </pre>
                </div>
            </div>
        </section>

        <section className="space-y-12">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight text-center italic">Crawler FAQ: Managing Your Directives</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {[
                    { q: "Can I block specific bots?", a: "Yes. You can target specific user-agents like 'Googlebot-Image' to block image indexing while allowing text indexing, or 'AdsBot-Google' to manage how your landing pages are crawled for ad quality." },
                    { q: "What is Crawl-delay?", a: "Crawl-delay is a directive that tells bots how long to wait (in seconds) between requests. This is useful for preventing smaller servers from being overwhelmed by aggressive crawlers like Yandex or Baidu." },
                    { q: "Does Disallow act as a shield?", a: "No. A robots.txt rule is a request, not a command. While reputable crawlers like Google follow it, malicious bots will ignore it. Never use robots.txt to secure sensitive data like customer lists." },
                    { q: "How do I test my file?", a: "After generating and uploading your file, use the 'Robots Testing Tool' inside Google Search Console. It will highlight any syntax errors or accidental blocks that might prevent your site from ranking." }
                ].map((item, i) => (
                    <div key={i} className="p-8 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[2.5rem] shadow-sm hover:shadow-indigo-500/5 transition-shadow">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-2">Protocol Insight {i+1}</h4>
                        <p className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-4 tracking-tight leading-tight italic">{item.q}</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed">{item.a}</p>
                    </div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
