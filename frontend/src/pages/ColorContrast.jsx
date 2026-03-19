import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { Palette, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "../utils/cn";

export function ColorContrast() {
  useSeo("WCAG Color Contrast Checker Online - QuickDevToolsHub", "Check color contrast for accessibility compliance. Ensure your foreground and background colors meet WCAG 2.1 AA and AAA standards.");

  const [fg, setFg] = useState("#FFFFFF");
  const [bg, setBg] = useState("#6366f1");

  const getLuminance = (hex) => {
    const rgb = hex.replace(/^#/, '').match(/.{2}/g).map(x => parseInt(x, 16) / 255);
    const [r, g, b] = rgb.map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const getContrast = (hex1, hex2) => {
    const lum1 = getLuminance(hex1);
    const lum2 = getLuminance(hex2);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
  };

  const contrast = getContrast(fg, bg);
  const aaNormal = contrast >= 4.5;
  const aaLarge = contrast >= 3.0;
  const aaaNormal = contrast >= 7.0;
  const aaaLarge = contrast >= 4.5;

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6 px-4">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Palette className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">Color Contrast Checker</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Ensure your digital design is accessible. This utility calculates the contrast ratio between foreground and background colors according to WCAG 2.1 standards.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-6 md:p-10 shadow-2xl transition-colors duration-300">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                    <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Foreground</label>
                    <div className="flex gap-3">
                        <input type="color" value={fg} onChange={(e) => setFg(e.target.value.toUpperCase())} className="h-12 w-12 rounded cursor-pointer bg-transparent border-none outline-none"/>
                        <input type="text" value={fg} onChange={(e) => setFg(e.target.value.toUpperCase())} className="flex-1 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl px-4 text-zinc-100 light:text-zinc-900 font-mono shadow-inner"/>
                    </div>
                </div>
                <div className="space-y-3">
                    <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Background</label>
                    <div className="flex gap-3">
                        <input type="color" value={bg} onChange={(e) => setBg(e.target.value.toUpperCase())} className="h-12 w-12 rounded cursor-pointer bg-transparent border-none outline-none"/>
                        <input type="text" value={bg} onChange={(e) => setBg(e.target.value.toUpperCase())} className="flex-1 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl px-4 text-zinc-100 light:text-zinc-900 font-mono shadow-inner"/>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
               <h3 className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Live Preview</h3>
               <div 
                 className="w-full h-40 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all shadow-xl"
                 style={{ backgroundColor: bg, color: fg }}
               >
                 <span className="text-3xl font-bold">The Quick Brown Fox</span>
                 <span className="text-sm opacity-80">Jumps over the lazy dog.</span>
               </div>
            </div>
          </div>

          <div className="space-y-8 bg-zinc-950/50 light:bg-white/50 p-8 rounded-2xl border border-zinc-800 light:border-zinc-200 transition-colors duration-300">
             <div className="flex flex-col items-center justify-center p-6 border-b border-zinc-800 light:border-zinc-200">
                <span className="text-6xl font-black text-indigo-500 tracking-tighter">{contrast.toFixed(2)}:1</span>
                <span className="text-sm text-zinc-500 light:text-zinc-400 mt-2 font-bold uppercase tracking-widest italic">Contrast Ratio</span>
             </div>

             <div className="grid grid-cols-2 gap-4">
                <div className={cn("p-4 rounded-xl flex flex-col items-center gap-2 border transition-all", aaNormal ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-red-500/10 border-red-500/30 text-red-400")}>
                    {aaNormal ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                    <span className="text-xs font-bold">WCAG AA Normal</span>
                </div>
                <div className={cn("p-4 rounded-xl flex flex-col items-center gap-2 border transition-all", aaLarge ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-red-500/10 border-red-500/30 text-red-400")}>
                    {aaLarge ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                    <span className="text-xs font-bold">WCAG AA Large</span>
                </div>
                <div className={cn("p-4 rounded-xl flex flex-col items-center gap-2 border transition-all", aaaNormal ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-red-500/10 border-red-500/30 text-red-400")}>
                    {aaaNormal ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                    <span className="text-xs font-bold">WCAG AAA Normal</span>
                </div>
                <div className={cn("p-4 rounded-xl flex flex-col items-center gap-2 border transition-all", aaaLarge ? "bg-green-500/10 border-green-500/30 text-green-400" : "bg-red-500/10 border-red-500/30 text-red-400")}>
                    {aaaLarge ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                    <span className="text-xs font-bold">WCAG AAA Large</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* SEO Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 transition-colors duration-300">
        <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900 mb-6 font-serif">WCAG Color Contrast Guidelines</h2>
        <div className="prose prose-zinc prose-invert light:prose-neutral max-w-none text-zinc-400 light:text-zinc-600 text-sm leading-relaxed space-y-6">
            <p>
                To provide accessible content for users with vision impairments, the Web Content Accessibility Guidelines (WCAG) specify minimum contrast ratios. For standard text, a level AA rating requires a contrast ratio of at least <strong>4.5:1</strong>. For larger text (typically 18pt or 14pt bold and up), the minimum is lowered to <strong>3.0:1</strong>.
            </p>
            <p className="bg-zinc-950 light:bg-zinc-100 p-6 rounded-2xl border border-zinc-900 light:border-zinc-200 italic shadow-inner transition-colors duration-300">
                "The intent of this requirement is to provide enough contrast between text and its background so that it can be read by people with moderately low vision." — WCAG 2.1 Documentation.
            </p>
            <div className="grid md:grid-cols-2 gap-12 pt-6">
                <div>
                   <h3 className="text-lg font-bold text-zinc-200 light:text-zinc-800 uppercase tracking-tighter mb-4">WCAG AA Compliance</h3>
                   <ul className="list-disc list-inside space-y-2">
                       <li>Normal Text (4.5:1)</li>
                       <li>Large Text (3.0:1)</li>
                       <li>UI Components/Graphics (3.0:1)</li>
                   </ul>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-zinc-200 light:text-zinc-800 uppercase tracking-tighter mb-4">WCAG AAA Compliance</h3>
                    <ul className="list-disc list-inside space-y-2">
                        <li>Normal Text (7.0:1)</li>
                        <li>Large Text (4.5:1)</li>
                    </ul>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
