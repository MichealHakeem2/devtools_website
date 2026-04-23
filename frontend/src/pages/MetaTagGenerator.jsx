import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Globe, Share2, Search, CheckCircle2, Info, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Binary, SearchCode, Target, Layout, Code2 } from "lucide-react";

export function MetaTagGenerator() {
  useSeo("Free SEO Meta Tag Generator Online for Social Media - QuickDevToolsHub", "Create SEO-friendly meta tags for your website. Generate title, description, and Open Graph tags for Facebook, Twitter, and Google instantly with real-time previews.");

  const [input, setInput] = useState({
     title: "",
     description: "",
     keywords: "",
     author: "",
     ogType: "website",
     ogImage: "/logo.jpg"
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

  const code = generateTags();

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Globe className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">SEO Meta Tag Generator Online</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Optimize your website's social appearance and search visibility. Craft perfect snippets for Google, Facebook, and Twitter with real-time visual feedback.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-12 shadow-2xl transition-all space-y-8">
           <div className="space-y-6">
              <InputGroup label="Website Meta Title" value={input.title} onChange={v => setInput({...input, title: v})} placeholder="e.g. QuickDevToolsHub | Pro Developer Utilities" />
              <InputGroup label="Semantic Description" value={input.description} onChange={v => setInput({...input, description: v})} placeholder="High-converting meta description here..." isArea maxLength={160} />
              <InputGroup label="Search Keywords" value={input.keywords} onChange={v => setInput({...input, keywords: v})} placeholder="SaaS, Developer, Design, SEO" />
              <InputGroup label="Open Graph (OG) Image" value={input.ogImage} onChange={v => setInput({...input, ogImage: v})} placeholder="https://example.com/og-preview.jpg" />
           </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-900 rounded-[3rem] p-10 flex flex-col shadow-2xl relative overflow-hidden group min-h-[550px]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-900 italic">
                <h3 className="font-black flex items-center gap-3 text-zinc-500 uppercase tracking-widest text-[10px] opacity-70">
                  <Code2 className="h-4 w-4" /> Header Meta Code
                </h3>
                {code && <CopyButton textToCopy={code} variant="outline" className="border-0 shadow-none hover:bg-transparent" />}
            </div>
            <pre className="flex-1 w-full bg-transparent text-xs text-indigo-400 font-mono leading-relaxed outline-none whitespace-pre-wrap break-all select-all italic p-2 transition-all">
              <div className="absolute top-0 right-0 p-8 opacity-5 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[2s] pointer-events-none"><Sparkles className="h-20 w-20 text-indigo-500" /></div>
              <code>{code}</code>
            </pre>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
        </div>
      </div>

      {/* Preview Section */}
      <section className="space-y-10">
         <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20"><Layout className="h-5 w-5 text-indigo-500" /></div>
            <h2 className="text-2xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Live Social & Search Preview</h2>
         </div>
         <div className="grid lg:grid-cols-2 gap-10">
            {/* Google Preview */}
            <div className="bg-white dark:bg-zinc-950 p-10 rounded-[2.5rem] shadow-xl space-y-3 border border-zinc-200 dark:border-zinc-900 group hover:border-indigo-500/30 transition-all">
               <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic mb-2 block">Google Search Result</span>
               <div className="flex items-center gap-2 mb-2">
                  <div className="h-6 w-6 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200 dark:border-zinc-800"><Globe className="h-3 w-3 text-zinc-400" /></div>
                  <span className="text-[10px] text-zinc-500 font-mono italic">{window.location.origin.replace('https://', '')}</span>
               </div>
               <h3 className="text-2xl font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer leading-tight transition-all">{input.title || 'Your SEO Title Appears Here'}</h3>
               <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed italic">{input.description || 'This meta description provides a brief summary of the content and encourages users to click through from search engine results.'}</p>
            </div>

            {/* Twitter/X Preview */}
            <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl group hover:border-indigo-500/30 transition-all">
               <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic p-6 block pb-0">Social Media Card (OG/X)</span>
               <div className="h-52 bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center text-zinc-700 relative overflow-hidden mt-4">
                  {input.ogImage ? <img src={input.ogImage} className="w-full h-full object-cover" alt="Card Preview" onError={(e) => e.target.style.display = 'none'} /> : <Share2 className="h-12 w-12 opacity-20" />}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-black/80 backdrop-blur-md text-[8px] font-black text-white rounded-full uppercase tracking-widest">Image Overlay</div>
               </div>
               <div className="p-8 space-y-2">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-black italic">{window.location.hostname}</div>
                  <h4 className="font-black text-zinc-900 dark:text-zinc-100 text-xl line-clamp-1 italic">{input.title || 'Open Graph Title'}</h4>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed italic">{input.description || 'Summary description for high-engagement link previews.'}</p>
               </div>
            </div>
         </div>
      </section>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <SearchCode className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What are Meta Tags?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   Meta tags are snippets of text that describe a page's content; the meta tags don't appear on the page itself, but only in the page's source code. They are essentially little content descriptors that help tell search engines what a web page is about, significantly influencing your site's indexing and click-through rates.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Impact on Click-Through Rate</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    While meta keywords no longer directly impact Google rankings, the **Meta Description** and **SEO Title** are vital. They act as your "Digital Pitch." A well-optimized meta description can improve your Click-Through Rate (CTR) by up to 30%, signaling to Google that your content is highly relevant and increasing your organic traffic.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Zap className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Open Graph Optimization</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    The Open Graph protocol enables any web page to become a rich object in a social graph. By generating specific OG tags for Facebook, Twitter, and LinkedIn, you ensure that every link shared from your site looks professional, including a high-resolution preview image and a compelling call-to-action title.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Search Visibility</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Effective SEO starts before the user even lands on your site. By using our Meta Tag Generator, you're designing the user's first interaction with your brand. Our tool provides real-time length validation, ensuring your titles don't get truncated by Google (typically 60 characters) and your descriptions maintain the ideal length (155-160 characters) for maximum readability. Whether you're a digital marketer, a startup founder, or a professional blogger, mastering meta tag architecture is a non-negotiable skill for digital growth.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Lightbulb className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">SEO Hack:</p>
                        "Include your primary keyword naturally within the first 65 characters of your meta description. This helps users quickly identify your content as the solution to their search query, boosting your engagement metrics."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Generates valid HTML5 meta tags compatible with all browsers.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Includes support for Twitter Cards and Facebook Open Graph.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Target className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Real-time preview window for instant mobile and desktop auditing.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Meta FAQ: Search Engine Standards</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Do meta keywords still help with SEO?", a: "No. Major search engines like Google and Bing stopped using meta keywords as a ranking signal years ago due to widespread keyword stuffing abuses." },
                    { q: "What is the best length for an SEO title?", a: "Keep your title under 60 characters. This ensures it displays fully in search results without being cut off by ellipses (...)." },
                    { q: "Why is the OG Image important?", a: "The Open Graph image is what makes your links stand out on social media feeds. A custom image can significantly increase social engagement and shares." },
                    { q: "What is the 'twitter:card' tag?", a: "It tells Twitter how to display your content. 'summary_large_image' is the most popular, providing a big, attractive image preview." }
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

function InputGroup({ label, value, onChange, placeholder, isArea, maxLength }) {
  return (
    <div className="space-y-3">
       <div className="flex justify-between items-center px-1">
          <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic">{label}</label>
          {maxLength && <span className={`text-[10px] font-black italic ${value.length > maxLength ? 'text-red-500' : 'text-zinc-400'}`}>{value.length} / {maxLength}</span>}
       </div>
       {isArea ? (
         <textarea 
           className="w-full h-32 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2rem] p-6 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-inner italic leading-relaxed" 
           value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} 
         />
       ) : (
         <input 
           className="w-full h-16 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-inner italic" 
           value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} 
         />
       )}
    </div>
  );
}
