import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Ruler, ArrowRightLeft, ShieldCheck, Sparkles, TrendingUp, Lightbulb, Zap, Layers } from "lucide-react";

export function CssConverter() {
  useSeo("CSS Unit Converter px to rem Online Free - QuickDevToolsHub", "Free online utility to convert pixels to rem or rem to pixels instantly. Standardize your CSS units for responsive web design and accessibility.");

  const [px, setPx] = useState(16);
  const [rem, setRem] = useState(1);
  const [baseSize, setBaseSize] = useState(16);
  const [mode, setMode] = useState("pxToRem");

  const getRemValue = () => Number(px) / Number(baseSize);
  const getPxValue = () => Number(rem) * Number(baseSize);

  const displayPx = mode === "pxToRem" ? px : getPxValue();
  const displayRem = mode === "pxToRem" ? getRemValue() : rem;

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Ruler className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Free CSS Unit Converter (px/rem)</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Modernize your design workflow. Convert between fixed pixels and scalable rem units instantly to build perfectly responsive, accessible web layouts.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-12 shadow-2xl space-y-10 transition-all">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pb-10 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex flex-col gap-3 w-full sm:w-auto">
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Layers className="h-4 w-4" /> Root Font Size Base</label>
            <div className="flex items-center gap-4">
              <input
                type="number"
                value={baseSize}
                onChange={(e) => setBaseSize(e.target.value)}
                className="w-28 h-14 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-center text-xl font-black text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-all"
              />
              <span className="text-zinc-400 font-black text-xs uppercase tracking-widest italic">Pixels</span>
            </div>
          </div>
          
          <button 
            onClick={() => setMode(mode === "pxToRem" ? "remToPx" : "pxToRem")}
            className="flex items-center gap-4 h-14 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all shadow-xl active:scale-95 text-[11px] uppercase tracking-widest group"
          >
            <ArrowRightLeft className="h-4 w-4 group-hover:rotate-180 transition-transform duration-700" /> Swap Direction
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Zap className="h-4 w-4" /> Input Value</h2>
            <div className="relative group">
              <input
                type="number"
                value={mode === "pxToRem" ? px : rem}
                onChange={(e) => mode === "pxToRem" ? setPx(e.target.value) : setRem(e.target.value)}
                className="w-full text-5xl font-black bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 focus:border-indigo-500/50 rounded-[2.5rem] p-12 text-zinc-900 dark:text-zinc-100 focus:outline-none transition-all shadow-inner text-center italic"
              />
              <span className="absolute bottom-6 right-10 text-zinc-300 dark:text-zinc-800 font-black text-xs uppercase tracking-widest italic pointer-events-none">{mode === "pxToRem" ? "pixels" : "rem"}</span>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center px-1">
              <h2 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2"><Sparkles className="h-4 w-4" /> Converted Result</h2>
              <CopyButton textToCopy={mode === "pxToRem" ? `${displayRem}rem` : `${displayPx}px`} variant="outline" className="border-0 shadow-none hover:bg-transparent" />
            </div>
            <div className="w-full text-5xl font-black bg-zinc-950 border border-zinc-800 rounded-[2.5rem] p-12 text-indigo-400 shadow-xl text-center relative transition-all italic overflow-hidden group">
               <div className="absolute top-0 right-0 p-6 opacity-5 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[2s]"><TrendingUp className="h-12 w-12" /></div>
              {mode === "pxToRem" ? displayRem.toFixed(3) : displayPx.toFixed(1)}
              <span className="absolute bottom-6 right-10 text-zinc-800 font-black text-xs uppercase tracking-widest italic opacity-60">
                {mode === "pxToRem" ? "rem" : "pixels"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Ruler className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Why Conversion Matters</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   In the early days of web design, everything was measured in fixed pixels (px). However, modern web standards prioritize "Fluidity" and "Accessibility." By converting your pixel measurements into relative `rem` units, you ensure that your design scales gracefully when a user adjusts their browser's default font size, making your site usable for everyone.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">The 16px Standard</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    The vast majority of modern browsers (including Chrome, Firefox, and Safari) use a default root font-size of 16 pixels. This means that 1rem is mathematically equal to 16px. Our converter uses this as the base value, but allows you to adjust it to match specific design systems like the "62.5% hack" which centers the math around a 10px base.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Accessibility Compliance</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Using relative units like `rem` is a key requirement for meeting WCAG (Web Content Accessibility Guidelines). Fixed pixel values prevent users with visual impairments from increasing the text size, which can directly impact your site's SEO ranking and user experience metrics. Scalable units are the mark of a professional developer.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Responsive Units</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Transitioning from a pixel-perfect design in Figma to a responsive React project requires a lot of mental math. Our converter removes that cognitive load, allowing you to focus on the aesthetics while we handle the arithmetic. Whether you're setting padding, margin, or font-size, using `rem` ensures your components maintain their visual ratios across mobile, tablet, and ultra-wide desktop monitors. It's the standard for production-grade CSS.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">CSS Math Hack:</p>
                        "If you find yourself constantly converting 16, 24, 32, and 64 pixels, try to memorize the common rem equivalents: 1rem, 1.5rem, 2rem, and 4rem. It will drastically speed up your styling workflow in Tailwind or Vanilla CSS."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Support for custom base sizes for bespoke design systems.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><TrendingUp className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant dual-direction conversion (px to rem and vice-versa).</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Zap className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">High-precision decimal output for sub-pixel accuracy.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Unit FAQ: Professional Styling Guides</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "What does 'rem' stand for?", a: "'rem' stands for 'root em'. Unlike 'em' units which are relative to the parent element, 'rem' units are always relative to the <html> (root) font size, making them predictable across the entire site." },
                    { q: "When should I still use pixels?", a: "Pixels are still great for properties that shouldn't scale, such as border widths (usually 1px or 2px) or thin shadows, where you want a consistent hairline effect regardless of zoom." },
                    { q: "Does this affect SEO?", a: "Indirectly, yes. Google prioritizes sites that are mobile-friendly and accessible. Using scalable units is a core part of technical SEO and accessibility compliance." },
                    { q: "How do I handle retina screens?", a: "Retina screens have a higher pixel density, but the CSS 'logical' pixel remains the same. Our converter handles the logical pixel units used in your CSS stylesheets." }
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
