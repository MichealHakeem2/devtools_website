import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { Box, RefreshCw, Layers, ShieldCheck, Sparkles, TrendingUp, Lightbulb, Zap, Monitor } from "lucide-react";
import { CopyButton } from "../components/CopyButton";

export function GlassmorphismGenerator() {
  useSeo("Free CSS Glassmorphism Generator Tool Online - QuickDevToolsHub", "Create modern frosted glass UI effects with CSS. Adjust blur, opacity, and saturation visually with real-time preview and copy ready-to-use CSS backdrop-filter code instantly.");

  const [opacity, setOpacity] = useState(0.2);
  const [blur, setBlur] = useState(12);
  const [saturation, setSaturation] = useState(180);
  const [borderWidth, setBorderWidth] = useState(1);

  const cssValue = `background: rgba(255, 255, 255, ${opacity});
backdrop-filter: blur(${blur}px) saturate(${saturation}%);
-webkit-backdrop-filter: blur(${blur}px) saturate(${saturation}%);
border: ${borderWidth}px solid rgba(255, 255, 255, 0.4);
border-radius: 30px;
box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.18);`;

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Box className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Glassmorphism CSS Generator</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all underline-offset-4">
            Design stunning "frosted glass" UI components visually. Generate high-performance CSS backdrop-filter code for modern, translucent web interfaces.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,450px] gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl transition-all space-y-10">
            <div className="space-y-10">
                <div className="flex justify-between items-center px-1 border-b border-zinc-100 dark:border-zinc-800 pb-4 italic">
                    <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2"><Layers className="h-4 w-4" /> Effect Parameters</h3>
                    <button onClick={() => { setOpacity(0.2); setBlur(12); setSaturation(180); setBorderWidth(1); }} className="text-indigo-500 hover:text-indigo-400 flex items-center gap-2 font-black text-[10px] uppercase tracking-widest transition-colors"><RefreshCw className="h-3 w-3" /> Reset Tools</button>
                </div>

                <div className="space-y-8">
                   <div className="space-y-4">
                      <div className="flex justify-between items-center text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">
                          <span>Transparency ({Math.round(opacity * 100)}%)</span>
                      </div>
                      <input type="range" min="0" max="1" step="0.01" value={opacity} onChange={e => setOpacity(parseFloat(e.target.value))} className="w-full accent-indigo-600 h-2 bg-zinc-100 dark:bg-zinc-950 rounded-lg appearance-none cursor-pointer shadow-inner" />
                   </div>
                   <div className="space-y-4">
                      <div className="flex justify-between items-center text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">
                          <span>Blur Intensity ({blur}px)</span>
                      </div>
                      <input type="range" min="0" max="40" step="1" value={blur} onChange={e => setBlur(parseInt(e.target.value))} className="w-full accent-indigo-600 h-2 bg-zinc-100 dark:bg-zinc-950 rounded-lg appearance-none cursor-pointer shadow-inner" />
                   </div>
                   <div className="space-y-4">
                      <div className="flex justify-between items-center text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">
                          <span>Saturation Bloom ({saturation}%)</span>
                      </div>
                      <input type="range" min="0" max="300" step="5" value={saturation} onChange={e => setSaturation(parseInt(e.target.value))} className="w-full accent-indigo-600 h-2 bg-zinc-100 dark:bg-zinc-950 rounded-lg appearance-none cursor-pointer shadow-inner" />
                   </div>
                   <div className="space-y-4">
                      <div className="flex justify-between items-center text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">
                          <span>Border Strength ({borderWidth}px)</span>
                      </div>
                      <input type="range" min="0" max="5" step="1" value={borderWidth} onChange={e => setBorderWidth(parseInt(e.target.value))} className="w-full accent-indigo-600 h-2 bg-zinc-100 dark:bg-zinc-950 rounded-lg appearance-none cursor-pointer shadow-inner" />
                   </div>
                </div>
            </div>
        </div>

        <div className="flex flex-col gap-10">
            <div className="flex-1 min-h-[400px] rounded-[4rem] flex items-center justify-center p-10 transition-all shadow-2xl relative overflow-hidden group border-4 border-white dark:border-zinc-950">
               <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 opacity-90 transition-opacity"></div>
               <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-yellow-400/40 rounded-full blur-[100px] animate-pulse"></div>
               <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-400/40 rounded-full blur-[120px] animate-bounce-slow"></div>

               <div 
                 className="relative z-10 w-full max-w-sm min-h-[250px] shadow-[0_32px_128px_rgba(0,0,0,0.2)] flex flex-col items-center justify-center text-center p-12 transition-all duration-700 transform group-hover:scale-[1.03]"
                 style={{ 
                    backgroundColor: `rgba(255, 255, 255, ${opacity})`, 
                    backdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
                    WebkitBackdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
                    border: `${borderWidth}px solid rgba(255, 255, 255, 0.3)`,
                    borderRadius: "45px"
                 }}
               >
                  <div className="absolute top-0 right-0 p-8 opacity-20 scale-150 transition-transform group-hover:rotate-45 duration-1000"><Sparkles className="h-10 w-10 text-white" /></div>
                  <div className="h-16 w-16 bg-white/20 rounded-[1.2rem] flex items-center justify-center mb-8 shadow-2xl backdrop-blur-3xl border border-white/30 transform group-hover:rotate-12 transition-transform">
                     <Layers className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-white font-black text-3xl uppercase tracking-tighter mb-4 italic drop-shadow-md">Glass Deck</h3>
                  <p className="text-white/90 text-xs font-bold tracking-tight px-6 leading-relaxed italic drop-shadow-sm">Synthesizing translucent depth across high-vibrance mesh gradients.</p>
               </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 shadow-inner relative overflow-hidden group">
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-900 italic">
                    <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-3 opacity-70"><Zap className="h-4 w-4" /> Production CSS Manifest</h4>
                    <CopyButton textToCopy={cssValue} variant="outline" className="border-zinc-800" />
                </div>
                <pre className="text-[11px] font-mono font-black text-indigo-400 leading-relaxed overflow-x-auto select-all p-8 bg-black/20 rounded-3xl italic scrollbar-hide">
                    {cssValue}
                </pre>
            </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <Box className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is Glassmorphism?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   Glassmorphism is a modern UI design trend characterized by translucent, multi-layered layouts that mimic the appearance of frosted glass. Popularized by Apple's macOS Big Sur and Microsoft's Windows 11 (Fluent Design), this aesthetic relies on "Backdrop Blur" and subtle borders to create a sense of vertical depth and hierarchy without needing traditional shadows.
                </p>
            </div>
            <div className="space-y-4 transition-all">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Key Design Pillars</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors font-bold underline decoration-indigo-500/30 decoration-4 underline-offset-4">
                    A successful glass effect relies on three core properties: **Transparency** (low opacity), **Blur** (high Gaussian blur values), and **Vibrancy** (saturation). To make a "glass" element pop, it's essential to use high-contrast backgrounds underneath—like colorful mesh gradients—allowing the backdrop-filter to catch and bloom the colors through the translucent layer.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Performance & Compatibility</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Building glass effects with CSS is far more efficient than using static image assets. It uses the GPU's hardware acceleration via the `backdrop-filter` property. Our generator provides both standard and `-webkit-` prefixed properties to ensure that your modern UI renders correctly across Safari, Chrome, Edge, and modern Firefox versions.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700 hover:bg-white dark:hover:bg-zinc-900">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic transition-all group-hover:decoration-indigo-500">The Translucent Revolution</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Web design in the current era focuses on "Content Context." By allowing a blurred hint of the background to show through your UI panels, you create a cohesive sense of space where the user always knows where they are in the application hierarchy. This design style is particularly effective for modals, sidebars, and navigation bars where "Floating" aesthetics help distinguish interactive layers.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Glass Design Pro-Tip:</p>
                        "The secret is the border. Use a semi-transparent white (rgba 255,255,255,0.4) thin border. This acts as a 'Light Catch,' defining the edges of the glass and preventing it from looking like a simple gray box. High saturation values help the glass stay vibrant."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Implements high-fidelity Gaussian blur for realistic texture.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><TrendingUp className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Adjustable saturation to bloom background colors through the glass.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Lightbulb className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant one-click copy for production-ready CSS snippets.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight text-center italic transition-all group-hover:text-indigo-500">Glassmorphism FAQ: Build Premium UI</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {[
                    { q: "Which browsers support backdrop-filter?", a: "Almost all modern browsers including Chrome, Safari, Edge, and Firefox (v103+). Older browsers may ignore the blur but will still render the fallback background color." },
                    { q: "How do I choosing the right opacity?", a: "For a realistic glass effect, stay between 0.1 and 0.3. Values higher than 0.4 start looking like solid cards rather than translucent glass." },
                    { q: "Is glassmorphism good for mobile?", a: "Yes, but use it sparingly. Excessive use of high-intensity blurs can slightly impact battery life on older mobile devices as it requires GPU cycles." },
                    { q: "Why use 'saturate'?", a: "Blurring a background often mutes background colors. Increasing saturation (e.g., 180%) makes the background colors pop through the blur, keeping the UI vibrant." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">UI Design Query {i+1}</h4>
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
