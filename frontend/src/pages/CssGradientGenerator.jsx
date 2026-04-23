import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { Palette, RefreshCw, Layers, ShieldCheck, Sparkles, TrendingUp, Lightbulb, Zap, Monitor } from "lucide-react";
import { CopyButton } from "../components/CopyButton";
import { cn } from "../utils/cn";

export function CssGradientGenerator() {
  useSeo("Free CSS Gradient Generator Tool Online - QuickDevToolsHub", "Create beautiful CSS linear and radial gradients visually. Adjust colors, angles, and types with real-time preview and copy ready-to-use CSS code instantly.");

  const [color1, setColor1] = useState("#6366f1");
  const [color2, setColor2] = useState("#ec4899");
  const [angle, setAngle] = useState(135);
  const [type, setType] = useState("linear");

  const cssValue = type === "linear" 
    ? `linear-gradient(${angle}deg, ${color1}, ${color2})`
    : `radial-gradient(circle, ${color1}, ${color2})`;

  const generateStyle = { background: cssValue };

  const randomize = () => {
    const randomHex = () => "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setColor1(randomHex());
    setColor2(randomHex());
    setAngle(Math.floor(Math.random() * 360));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Palette className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">CSS Gradient Generator</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all underline-offset-4">
            Design stunning high-fidelity backgrounds visually. Create linear and radial gradients with sub-pixel precision and export production-ready CSS code.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,450px] gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl transition-all space-y-10">
            <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Color Stop A</label>
                    <div className="flex gap-4">
                        <input type="color" value={color1} onChange={e => setColor1(e.target.value)} className="h-16 w-16 rounded-2xl cursor-pointer bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm transition-transform hover:scale-110" />
                        <input type="text" value={color1} onChange={e => setColor1(e.target.value)} className="flex-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 text-sm font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-inner" />
                    </div>
                </div>
                <div className="space-y-4">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Color Stop B</label>
                    <div className="flex gap-4">
                        <input type="color" value={color2} onChange={e => setColor2(e.target.value)} className="h-16 w-16 rounded-2xl cursor-pointer bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm transition-transform hover:scale-110" />
                        <input type="text" value={color2} onChange={e => setColor2(e.target.value)} className="flex-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 text-sm font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-inner" />
                    </div>
                </div>
            </div>

            <div className="space-y-8 pt-4">
                <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">
                        <span>Radial Rotation / Linear Angle ({angle}°)</span>
                        <button onClick={randomize} className="text-indigo-500 hover:text-indigo-400 flex items-center gap-2 font-black transition-colors"><RefreshCw className="h-3 w-3" /> Randomize</button>
                    </div>
                    <input type="range" min="0" max="360" value={angle} onChange={e => setAngle(parseInt(e.target.value))} className="w-full h-2 bg-zinc-100 dark:bg-zinc-950 rounded-full appearance-none cursor-pointer accent-indigo-500 shadow-inner" />
                </div>

                <div className="space-y-4">
                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Gradient Interpolation Style</span>
                    <div className="grid grid-cols-2 gap-6">
                        <button onClick={() => setType("linear")} className={cn("h-16 rounded-2xl text-[11px] font-black uppercase tracking-widest border transition-all", type === 'linear' ? 'bg-indigo-600 border-indigo-500 text-white shadow-xl' : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-indigo-500')}>Linear Gradient</button>
                        <button onClick={() => setType("radial")} className={cn("h-16 rounded-2xl text-[11px] font-black uppercase tracking-widest border transition-all", type === 'radial' ? 'bg-indigo-600 border-indigo-500 text-white shadow-xl' : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-indigo-500')}>Radial Gradient</button>
                    </div>
                </div>
            </div>
        </div>

        <div className="space-y-8 flex flex-col">
            <div className="flex-1 min-h-[350px] rounded-[3.5rem] shadow-2xl border-4 border-white dark:border-zinc-950 flex flex-col items-center justify-center p-8 text-center animate-in zoom-in-95 duration-700 relative overflow-hidden group transition-all" style={generateStyle}>
                <div className="absolute top-0 right-0 p-8 opacity-20 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[3s]"><Sparkles className="h-12 w-12 text-white" /></div>
                <div className="relative z-10 space-y-4">
                    <Layers className="h-10 w-10 text-white/50 mb-4 mx-auto drop-shadow-lg" />
                    <span className="block text-white font-black text-sm uppercase tracking-[0.2em] opacity-80 mix-blend-difference italic pointer-events-none">Interactive Vector Preview</span>
                </div>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 shadow-inner relative overflow-hidden group">
                <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-900 italic">
                    <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest flex items-center gap-3 opacity-70"><Zap className="h-4 w-4" /> Production CSS Manifest</h4>
                    <CopyButton textToCopy={`background: ${cssValue};`} variant="outline" className="border-zinc-800" />
                </div>
                <pre className="text-[11px] font-mono font-black text-indigo-400 leading-relaxed overflow-x-auto select-all p-6 bg-black/20 rounded-2xl italic transition-colors group-hover:text-indigo-300">
                    background: {cssValue};
                </pre>
            </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4 transition-all">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <Palette className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What are CSS Gradients?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   CSS gradients are a powerful way to display smooth transitions between two or more Specified colors. Unlike traditional background images, gradients are generated mathematically by the browser, meaning they remain crisp at any resolution or zoom level. They significantly reduce page load times compared to bitmap images like .jpg or .png, saving hundreds of kilobytes in the process.
                </p>
            </div>
            <div className="space-y-4 transition-all">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Linear vs Radial Types</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors font-bold underline decoration-indigo-500/30 decoration-4 underline-offset-4">
                    Linear gradients follow a straight line (horizontal, vertical, or diagonal), while radial gradients radiate outward from a central point. Linear gradients are perfect for subtle section dividers and button highlights, whereas radial gradients excel at creating focal points, "spotlight" effects, and orb-like UI components for high-fidelity web applications.
                </p>
            </div>
            <div className="space-y-4 transition-all">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Performance Benefits</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Because gradients are parsed directly from the stylesheet, they require zero external HTTP requests. Replacing a static background hero with a dynamic CSS gradient can improve your **Largest Contentful Paint (LCP)** score and Core Web Vitals significantly. Our generator ensures cross-browser compatibility and optimized syntax for modern GPU rendering.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700 hover:bg-white dark:hover:bg-zinc-900">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic transition-all group-hover:decoration-indigo-500">Mastering Modern Web Aesthetics</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Web design in the current era focuses heavily on "Vibrancy" and "Depth." By using high-contrast colors (like indigo and magenta) and adjusting the angle to a non-standard degrees (like 135° or 45°), you can create dynamic layouts that feel premium and modern. Our generator allows you to see these changes in real-time, ensuring that your background doesn't just look "okay," but feels "alive." 
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Design Pro-Tip:</p>
                        "For a truly modern 'Glassmorphism' look, use a subtle 135° linear gradient with low opacity. This creates a soft 'light source' effect that makes your UI panels look three-dimensional and professional."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Generate standard-compliant background CSS for all modern browsers.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><TrendingUp className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Optimized for high-DPI screens and Retina display pixel densities.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Lightbulb className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant randomization feature for unique color discovery in one click.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight text-center italic transition-all group-hover:text-indigo-500">Gradient FAQ: Elevate Your UI</h2>
            <div className="grid md:grid-cols-2 gap-8">
                {[
                    { q: "What's the best angle for linear gradients?", a: "The 'Sweet Spot' for modern web design is usually 45 degrees or 135 degrees. These diagonal sweeps create more visual interest than standard horizontal or vertical splits." },
                    { q: "Can I use HEX codes directly?", a: "Yes. Our tool supports both a visual color picker and direct HEX string input, allowing you to match your exact brand guidelines (e.g., #6366f1) perfectly." },
                    { q: "Are gradients accessible?", a: "Yes, provided you maintain high contrast between text and the background. Use our 'Color Contrast Checker' tool alongside this to ensure WCAG compliance." },
                    { q: "Do gradients slow down mobile devices?", a: "No. Modern mobile GPUs are highly optimized for rendering CSS gradients. They are significantly faster and more memory-efficient than loading large background image files." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Visual Query {i+1}</h4>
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
