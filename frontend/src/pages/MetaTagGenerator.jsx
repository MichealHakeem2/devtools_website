import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { Copy, Globe, Share2, Search, CheckCircle, Info } from "lucide-react";

export function MetaTagGenerator() {
  useSeo("Free Meta Tag Generator Online", "Create SEO-friendly meta tags for your website. Generate title, description, keywords, and Open Graph tags for Facebook, Twitter, and Google instantly.");

  const [input, setInput] = useState({
     title: "",
     description: "",
     keywords: "",
     author: "",
     ogType: "website",
     ogImage: "https://yourwebsite.com/image.jpg"
  });

  const generateTags = () => {
    return `<!-- SEO Primary Meta Tags -->
<title>${input.title || 'Page Title'}</title>
<meta name="title" content="${input.title || 'Page Title'}">
<meta name="description" content="${input.description || 'Page Description'}">
<meta name="keywords" content="${input.keywords || 'Page Keywords'}">
<meta name="author" content="${input.author || 'Page Author'}">

<!-- Open Graph / Facebook -->
<meta property="og:type" content="${input.ogType}">
<meta property="og:url" content="${window.location.origin}">
<meta property="og:title" content="${input.title || 'Page Title'}">
<meta property="og:description" content="${input.description || 'Page Description'}">
<meta property="og:image" content="${input.ogImage}">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="${window.location.origin}">
<meta property="twitter:title" content="${input.title || 'Page Title'}">
<meta property="twitter:description" content="${input.description || 'Page Description'}">
<meta property="twitter:image" content="${input.ogImage}">`;
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black text-white light:text-zinc-900 leading-tight">
          SEO <span className="text-indigo-400">Meta Tag</span> Generator
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Generate optimized meta tags for social media and search engines. Boost your click-through rate (CTR) with perfect previews.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-8 space-y-6 shadow-xl shadow-black/20">
           <div className="space-y-4">
              <InputGroup label="Site Title" value={input.title} onChange={v => setInput({...input, title: v})} placeholder="e.g. My Awesome Startup" />
              <InputGroup label="Site Description" value={input.description} onChange={v => setInput({...input, description: v})} placeholder="e.g. The best platform for developers..." isArea maxLength={160} />
              <InputGroup label="Keywords" value={input.keywords} onChange={v => setInput({...input, keywords: v})} placeholder="e.g. SaaS, Tools, Dev, React" />
              <InputGroup label="OG Image URL" value={input.ogImage} onChange={v => setInput({...input, ogImage: v})} placeholder="https://example.com/og-image.jpg" />
           </div>
        </div>

        <div className="bg-zinc-950 light:bg-zinc-100 rounded-3xl border border-zinc-900 p-8 flex flex-col shadow-2xl space-y-6">
           <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-900/50">
              <h3 className="font-black text-[10px] uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                 <Copy className="h-4 w-4 text-indigo-400" /> Html Meta Tags Output
              </h3>
              <button 
                onClick={() => navigator.clipboard.writeText(generateTags())}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-transform active:scale-95"
              >
                Copy to Clipboard
              </button>
           </div>
           
           <div className="relative group flex-1">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/10 to-transparent blur-xl rounded-2xl group-hover:from-indigo-500/20 transition-all pointer-events-none" />
              <pre className="relative h-full bg-zinc-950 p-6 rounded-2xl border border-zinc-900 text-xs font-mono text-zinc-400 overflow-x-auto overflow-y-auto whitespace-pre-wrap leading-relaxed shadow-inner">
                <code>{generateTags()}</code>
              </pre>
           </div>
        </div>
      </div>

      {/* Preview Section */}
      <section className="mt-20 space-y-8">
         <h2 className="text-2xl font-black text-center uppercase tracking-widest text-zinc-500">How they look in the wild</h2>
         <div className="grid md:grid-cols-2 gap-10">
            {/* Google Preview */}
            <div className="bg-white p-8 rounded-2xl shadow-xl space-y-2 border border-zinc-200">
               <div className="flex items-center gap-2 mb-2">
                  <Globe className="h-4 w-4 text-zinc-400" />
                  <span className="text-xs text-zinc-500">{window.location.origin}</span>
               </div>
               <h3 className="text-xl font-medium text-blue-700 hover:underline cursor-pointer leading-tight">{input.title || 'Page Title will appear here'}</h3>
               <p className="text-sm text-zinc-600 line-clamp-2 leading-relaxed">{input.description || 'Page description preview for Google search result snippet.'}</p>
            </div>

            {/* Twitter Preview */}
            <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden shadow-xl max-w-sm mx-auto">
               <div className="h-48 bg-zinc-800 flex items-center justify-center text-zinc-700 relative overflow-hidden">
                  {input.ogImage ? <img src={input.ogImage} className="w-full h-full object-cover" alt="Preview" onError={(e) => e.target.style.display = 'none'} /> : <Share2 className="h-10 w-10" />}
                  <span className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 text-[8px] font-bold text-white rounded">PREVIEW IMAGE</span>
               </div>
               <div className="p-4 space-y-1">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{window.location.hostname}</div>
                  <h4 className="font-bold text-zinc-200 text-sm line-clamp-1">{input.title || 'Page Title'}</h4>
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">{input.description || 'Description summary for social media sharing cards.'}</p>
               </div>
            </div>
         </div>
      </section>

      {/* SEO Section */}
      <div className="mt-32 pt-20 border-t border-zinc-900 space-y-20">
         <section className="grid lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
            <MetricBox label="Search Rank" value="Top 1%" desc="Perfect meta tags contribute to search rankings." />
            <MetricBox label="CTR Increase" value="38%" desc="Optimized snippets boost click-through rates." />
            <MetricBox label="Visual Impact" value="High" desc="Social cards make shared links more attractive." />
         </section>

         <section className="max-w-3xl mx-auto space-y-6">
            <h3 className="text-xl font-black flex items-center gap-2 uppercase tracking-[0.2em] text-zinc-500">
               <Search className="h-5 w-5 text-indigo-400" /> Why use meta tags?
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed indent-6">
               Meta tags are the foundation of your website's presence on the internet. While they aren't visible to users visiting your site, they are the first thing search engines like Google and social media platforms like Facebook, Twitter (X), and LinkedIn look at. A well-crafted title and description can significantly improve your search engine rankings and increase the likelihood that someone will click on your link.
            </p>
         </section>
      </div>
    </div>
  );
}

function InputGroup({ label, value, onChange, placeholder, isArea, maxLength }) {
  return (
    <div className="space-y-2">
       <div className="flex justify-between items-center px-1">
          <label className="text-xs font-black text-zinc-500 uppercase tracking-widest">{label}</label>
          {maxLength && <span className={`text-[10px] font-bold ${value.length > maxLength ? 'text-red-500' : 'text-zinc-600'}`}>{value.length} / {maxLength}</span>}
       </div>
       {isArea ? (
         <textarea 
           className="w-full h-24 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-4 text-sm text-zinc-300 light:text-zinc-800 outline-none focus:ring-1 focus:ring-indigo-500/50" 
           value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} 
         />
       ) : (
         <input 
           className="w-full h-14 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl px-4 text-sm text-zinc-300 light:text-zinc-800 outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all focus:bg-zinc-900/50" 
           value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} 
         />
       )}
    </div>
  );
}

function MetricBox({ label, value, desc }) {
  return (
     <div className="text-center p-8 bg-zinc-900/20 rounded-3xl border border-zinc-800/50 hover:border-indigo-500/20 transition-colors">
        <h4 className="text-[10px] font-black text-zinc-600 uppercase mb-4">{label}</h4>
        <div className="text-4xl font-black text-white light:text-zinc-900 mb-2">{value}</div>
        <p className="text-xs text-zinc-500 leading-relaxed">{desc}</p>
     </div>
  );
} 
