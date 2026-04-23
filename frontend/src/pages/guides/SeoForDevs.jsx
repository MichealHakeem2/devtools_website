import { useSeo } from "../../hooks/useSeo";
import { Link } from "react-router-dom";
import { Search, Globe, Zap, BarChart3, ArrowLeft, Terminal, LayoutDashboard, Share2, MousePointer2 } from "lucide-react";

export function SeoForDevs() {
  useSeo("SEO for Web Developers Guide 2026 - QuickDevToolsHub", "A complete technical SEO guide for engineers. Learn how Core Web Vitals, semantic HTML, and sitemap protocols impact your site's search authority.");

  return (
    <div className="max-w-4xl mx-auto py-16 px-6 space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header */}
      <section className="space-y-6 text-center">
        <Link to="/guides" className="inline-flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-widest italic mb-8 hover:translate-x-[-10px] transition-all"><ArrowLeft className="h-4 w-4" /> Back to Manifest</Link>
        <div className="h-20 w-20 rounded-[2.5rem] bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto shadow-2xl transition-transform hover:rotate-12"><Search className="h-10 w-10 text-blue-500" /></div>
        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">SEO for <span className="text-blue-500">Developers</span></h1>
        <p className="text-xl text-zinc-500 font-medium italic border-l-4 border-blue-500/20 pl-8 max-w-2xl mx-auto">Beyond the meta tags—understanding the technical infrastructure required for high-authority search ranking in the modern web ecosystem.</p>
      </section>

      {/* Content */}
      <article className="prose dark:prose-invert prose-blue max-w-none space-y-16">
        <section className="space-y-8 bg-zinc-50 dark:bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-100 dark:border-zinc-800 transition-all hover:bg-white dark:hover:bg-zinc-900 shadow-sm group">
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic group-hover:text-blue-500 transition-colors">The Developer's Role in SEO</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium italic">
            SEO is no longer just a marketing discipline; it is a fundamental part of frontend engineering. Google's algorithms now prioritize **Technical Integrity**—page speed, mobile responsiveness, and clean HTML structures—as heavily as content quality. As a developer, your choices in architecture (SSR vs CSR) and asset optimization (WebP vs PNG) directly dictate your site's visibility.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
             <div className="p-8 bg-white dark:bg-zinc-950 rounded-[2rem] border border-zinc-100 dark:border-zinc-900 space-y-4">
                <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4"><Zap className="h-5 w-5" /></div>
                <h4 className="text-xs font-black text-blue-500 uppercase italic">Core Web Vitals:</h4>
                <p className="text-[11px] text-zinc-500 italic">Metrics like LCP (Largest Contentful Paint) and CLS (Cumulative Layout Shift) are now explicit ranking signals. Efficiency in your JavaScript bundles is key.</p>
             </div>
             <div className="p-8 bg-white dark:bg-zinc-950 rounded-[2rem] border border-zinc-100 dark:border-zinc-900 space-y-4">
                <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4"><Globe className="h-5 w-5" /></div>
                <h4 className="text-xs font-black text-blue-500 uppercase italic">Semantic Manifest:</h4>
                <p className="text-[11px] text-zinc-500 italic">Proper use of &lt;header&gt;, &lt;main&gt;, and &lt;section&gt; helps crawlers understand your content hierarchy without relying on styling cues.</p>
             </div>
          </div>
        </section>

        <section className="space-y-12">
           <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic text-center">Foundational SEO Protocols</h2>
           <div className="grid md:grid-cols-2 gap-8">
              <SeoCard 
                icon={BarChart3} 
                title="Crawl Budget Management" 
                text="Avoid infinite loops in your links and ensure your robots.txt file provides a clear roadmap. Use our Sitemap Generator to keep your manifest clean and prioritized." 
              />
              <SeoCard 
                icon={Terminal} 
                title="Structured Data (Schema)" 
                text="Implementing JSON-LD helps search engines display 'Rich Results' (stars, prices, breadcrumbs). This significantly increases your Click-Through Rate (CTR)." 
              />
              <SeoCard 
                icon={Share2} 
                title="Social Graph Integrity" 
                text="OpenGraph (OG) and Twitter Card tags ensure your site looks professional when shared on social manifests. Use our Meta Tag Generator for consistent deployment." 
              />
              <SeoCard 
                icon={MousePointer2} 
                title="Accessible Navigation" 
                text="Clear internal linking and breadcrumb structures allow crawlers to discover all your specialized tool nodes efficiently." 
              />
           </div>
        </section>

        <section className="bg-zinc-950 p-12 rounded-[4rem] border border-zinc-800 space-y-10 relative overflow-hidden group">
           <div className="absolute inset-0 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
           <code className="text-blue-500 font-mono text-[10px] bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/20 mb-4 inline-block">SEARCH_ENGINE_OPTIMIZATION: ACTIVE</code>
           <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none relative z-10">Performance is <br /><span className="text-blue-500 underline decoration-8 decoration-blue-500/20 underline-offset-8">Authority</span></h2>
           <p className="text-sm text-zinc-500 max-w-xl leading-loose italic relative z-10 font-bold">
              Use our <Link to="/meta-tag-generator" className="text-blue-500 underline underline-offset-4 decoration-blue-500/30">Free Meta Tag Generator</Link> and <Link to="/sitemap-generator" className="text-blue-500 underline underline-offset-4 decoration-blue-500/30">Sitemap Generator</Link> to ensure your technical SEO manifest is production-ready.
           </p>
        </section>

        <section className="space-y-10 pb-20">
            <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">Technical SEO Checklist:</h2>
            <div className="space-y-4">
               {[
                 { q: "Is your site mobile-first?", a: "Over 70% of web traffic is mobile. Google uses mobile-first indexing, meaning your mobile manifest is your primary authority." },
                 { q: "Do you have 404 monitoring?", a: "Broken links drain crawl budget. Ensure all your internal tool links are valid and active." },
                 { q: "Is cumulative layout shift zero?", a: "Elements jumping as the page loads creates a poor UX. Use explicit height/width on images." },
                 { q: "Are canonical tags active?", a: "Prevent duplicate content issues by explicitly stating the 'canonical' version of every URL." }
               ].map((item, i) => (
                 <div key={i} className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm flex items-center gap-6 group hover:bg-white dark:hover:bg-zinc-950 transition-all">
                    <div className="h-10 w-10 flex-shrink-0 bg-blue-500/10 rounded-xl flex items-center justify-center text-[10px] font-black text-blue-500 border border-blue-500/20">0{i+1}</div>
                    <div>
                       <h4 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-tight italic mb-1">{item.q}</h4>
                       <p className="text-xs text-zinc-500 italic">{item.a}</p>
                    </div>
                 </div>
               ))}
            </div>
        </section>
      </article>
    </div>
  );
}

function SeoCard({ icon: Icon, title, text }) {
  return (
    <div className="p-8 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-[3rem] shadow-sm space-y-4 transition-all hover:shadow-blue-500/5 hover:-translate-y-1 group">
       <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 shadow-lg group-hover:scale-110 transition-transform"><Icon className="h-6 w-6" /></div>
       <h3 className="text-lg font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">{title}</h3>
       <p className="text-[11px] text-zinc-500 dark:text-zinc-500 leading-relaxed font-bold italic">{text}</p>
    </div>
  );
}
