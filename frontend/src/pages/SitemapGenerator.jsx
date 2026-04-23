import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { LayoutTemplate, Plus, Trash2, Globe, Sparkles, AlertCircle, RefreshCw, Layers, ShieldCheck, TrendingUp, Search, CheckCircle2 } from "lucide-react";

export function SitemapGenerator() {
  useSeo("Free XML Sitemap Generator Online - QuickDevToolsHub", "Generate Google-friendly XML sitemaps instantly. Boost your SEO by creating a comprehensive map of your website's architecture for search crawlers with custom priorities and frequencies.");

  const [urls, setUrls] = useState([{ url: "https://example.com/", priority: "1.0", freq: "daily" }]);
  const [xml, setXml] = useState("");
  const [generating, setGenerating] = useState(false);

  const addRow = () => setUrls([...urls, { url: "", priority: "0.5", freq: "monthly" }]);
  const removeRow = (idx) => setUrls(urls.filter((_, i) => i !== idx));
  const updateRow = (idx, field, val) => {
    const newUrls = [...urls];
    newUrls[idx][field] = val;
    setUrls(newUrls);
  };

  const generate = () => {
    setGenerating(true);
    setTimeout(() => {
        let res = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
        urls.forEach(u => {
          if (u.url) {
            res += `  <url>\n    <loc>${u.url}</loc>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>\n`;
          }
        });
        res += `</urlset>`;
        setXml(res);
        setGenerating(false);
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <LayoutTemplate className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">XML Sitemap Generator Tool</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Bridge the gap between your content and Google's index. Build, validate, and export comprehensive XML sitemaps to accelerate search engine discovery today.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,450px] gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 space-y-8 shadow-2xl transition-all">
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-zinc-100 dark:border-zinc-950 pb-4">
               <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2"><Globe className="h-4 w-4" /> Domain Path Configuration</h3>
               <span className="text-[10px] font-black text-indigo-500 uppercase italic">Active Nodes: {urls.length}</span>
            </div>
            
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {urls.map((u, i) => (
                  <div key={i} className="flex flex-wrap md:flex-nowrap gap-4 items-end animate-in fade-in slide-in-from-left-2 transition-all p-4 bg-zinc-50 dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-900/50 group">
                    <div className="flex-1 min-w-[200px] space-y-2">
                      <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Canonical URL</label>
                      <input type="text" value={u.url} onChange={e => updateRow(i, 'url', e.target.value)} className="w-full h-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner" placeholder="https://yourdomain.com/page" />
                    </div>
                    <div className="w-24 space-y-2">
                      <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Priority</label>
                      <select value={u.priority} onChange={e => updateRow(i, 'priority', e.target.value)} className="w-full h-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 text-[10px] font-black text-zinc-900 dark:text-zinc-100 outline-none appearance-none cursor-pointer">
                        <option>1.0</option><option>0.8</option><option>0.5</option><option>0.3</option><option>0.1</option>
                      </select>
                    </div>
                    <div className="w-32 space-y-2">
                      <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Frequency</label>
                      <select value={u.freq} onChange={e => updateRow(i, 'freq', e.target.value)} className="w-full h-12 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 text-[10px] font-black text-zinc-900 dark:text-zinc-100 outline-none appearance-none cursor-pointer">
                        <option>daily</option><option>weekly</option><option>monthly</option><option>yearly</option><option>never</option>
                      </select>
                    </div>
                    {urls.length > 1 && (
                      <button onClick={() => removeRow(i)} className="p-3.5 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500/20 transition-all border border-red-500/20 shadow-sm opacity-0 group-hover:opacity-100"><Trash2 className="h-4 w-4" /></button>
                    )}
                  </div>
                ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-950">
            <button onClick={addRow} className="flex-1 h-14 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-500 hover:text-indigo-500 font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95">
              <Plus className="h-4 w-4" /> Add Logic Row
            </button>
            <button onClick={generate} disabled={generating} className="flex-1 h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl active:scale-95 disabled:opacity-50">
              {generating ? <RefreshCw className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              {generating ? "Synthesizing XML..." : "Compile Sitemap Code"}
            </button>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 flex flex-col shadow-inner relative overflow-hidden group min-h-[500px]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-900 italic">
                <h3 className="font-black flex items-center gap-3 text-zinc-500 uppercase tracking-widest text-[10px] opacity-70">
                  <Layers className="h-4 w-4" /> Live Manifest Output
                </h3>
                {xml && <CopyButton textToCopy={xml} variant="outline" className="border-zinc-800" />}
            </div>
            <pre className="flex-1 w-full bg-transparent text-xs text-indigo-400 font-mono leading-relaxed outline-none whitespace-pre overflow-x-auto select-all italic p-2 transition-all">
              {xml || "<!-- Your synthesized sitemap will appear here after compilation -->"}
            </pre>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-64 h-64 bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-indigo-500/10 transition-colors"></div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Search className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is an XML Sitemap?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    An XML Sitemap is a highly structured roadmap of your website designed specifically for search engine crawlers like Googlebot and Bingbot. It informs search engines which URLs are available for crawling, which are the most important (Priority), and how often they are updated (Frequency). Without a sitemap, search engines rely solely on links, which might miss deeper nested pages or isolated content.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">SEO Power of Sitemaps</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Sitemaps play a critical role in <strong>Indexability</strong> and <strong>Crawl Budget Management</strong>. By providing a clean list of canonical URLs, you prevent search engines from wasting resources on redundant or low-value pages. For new websites with few external backlinks, a sitemap is often the only way to ensure your content is indexed in days rather than months.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Crawl-Efficiency Protocols</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Our generator follows the official <strong>Sitemaps.org protocol</strong>, ensuring 100% compatibility with all major search engines. By defining 'Changefreq' (daily, weekly, monthly), you signal to bots how much attention each section of your site needs, effectively prioritizing your fresh content for faster re-indexing and higher visibility in search results.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Site Architecture</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        A well-structured sitemap isn't just a list of links—it's a statement of your site's hierarchy. By assigning a 1.0 priority to your homepage and 0.8 to your primary category pages, you guide search engines toward the most valuable nodes of your application. This is especially vital for large-scale e-commerce platforms or content-heavy blogs where internal linking might be inconsistent across thousands of pages.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Architecture Pro-Tip:</p>
                        "Always list your sitemap location inside your robots.txt file (e.g., Sitemap: https://yoursite.com/sitemap.xml). This provides search engines with an immediate discovery mechanism the moment they land on your domain."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Ensures all deep-nested pages are discovered by Google Search Console.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><AlertCircle className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Reduces indexing latency by defining explicit update frequencies.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><RefreshCw className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports mass-upload of URLs for large-scale enterprise websites.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Sitemap FAQ: Optimize Your Indexing</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Is a sitemap required for Google ranking?", a: "While not strictly 'required' by all sites, Google explicitly recommends a sitemap for large sites, sites with complex navigation, or new domains that lack strong backlink profiles." },
                    { q: "What should I set the 'Priority' to?", a: "Assign 1.0 to your homepage, 0.8 to your main pillar pages (Services, Blog Index), and 0.5 to standard pages. Be realistic—if everything is high priority, nothing is." },
                    { q: "Can I have more than 50,000 URLs?", a: "A single sitemap is limited to 50,000 URLs and 50MB. For larger sites, you must use a 'Sitemap Index' file that groups multiple individual sitemap files together." },
                    { q: "Should I include 'noindex' pages?", a: "No. Your sitemap should only contain canonical URLs that you actively want to appear in search results. Including blocked pages confuses bots and wastes crawl budget." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">SEO Query {i+1}</h4>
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
