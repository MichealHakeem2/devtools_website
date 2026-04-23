import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { Palette, CheckCircle2, XCircle, ShieldCheck, Sparkles, TrendingUp, Lightbulb, Zap, Eye, Accessibility } from "lucide-react";
import { cn } from "../utils/cn";

export function ColorContrast() {
  useSeo("Free WCAG Color Contrast Checker Online - QuickDevToolsHub", "Calculate color contrast ratios for binary accessibility compliance. Ensure your foreground and background colors meet WCAG 2.1 AA and AAA standards instantly.");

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
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Accessibility className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">WCAG Color Contrast Checker</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Design with empathy. Validate your color palettes against international accessibility standards to ensure maximum readability for all users.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl transition-all">
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <div className="space-y-10 flex flex-col">
            <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Eye className="h-4 w-4" /> Foreground (Text)</label>
                    <div className="flex gap-4">
                        <input type="color" value={fg} onChange={(e) => setFg(e.target.value.toUpperCase())} className="h-16 w-16 rounded-2xl cursor-pointer bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm transition-all"/>
                        <input type="text" value={fg} onChange={(e) => setFg(e.target.value.toUpperCase())} className="flex-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 text-xl font-black text-zinc-900 dark:text-zinc-100 italic shadow-inner transition-all"/>
                    </div>
                </div>
                <div className="space-y-4">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> Background (UI)</label>
                    <div className="flex gap-4">
                        <input type="color" value={bg} onChange={(e) => setBg(e.target.value.toUpperCase())} className="h-16 w-16 rounded-2xl cursor-pointer bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm transition-all"/>
                        <input type="text" value={bg} onChange={(e) => setBg(e.target.value.toUpperCase())} className="flex-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 text-xl font-black text-zinc-900 dark:text-zinc-100 italic shadow-inner transition-all"/>
                    </div>
                </div>
            </div>

            <div className="space-y-4 flex-1 flex flex-col">
               <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Real-Time Simulation Preview</h3>
               <div 
                 className="flex-1 w-full min-h-[250px] rounded-[3rem] transition-all shadow-2xl flex flex-col items-center justify-center p-12 text-center border-4 border-white dark:border-zinc-950 overflow-hidden relative group"
                 style={{ backgroundColor: bg, color: fg }}
               >
                 <div className="absolute top-0 right-0 p-6 opacity-20 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[2s]"><Sparkles className="h-12 w-12" /></div>
                 <h4 className="text-4xl font-black italic tracking-tighter mb-4 leading-none">The Quick Brown Fox</h4>
                 <p className="text-sm font-bold opacity-80 italic tracking-wide max-w-sm">Jumps over the lazy dog. This block of text simulates how your chosen contrast ratio will appear on a real-world digital interface.</p>
               </div>
            </div>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 flex flex-col shadow-inner relative overflow-hidden group">
             <div className="flex flex-col items-center justify-center p-10 border-b border-zinc-900 mb-8 sticky top-0 bg-zinc-950/80 backdrop-blur-md z-10">
                <span className="text-8xl font-black text-indigo-400 tracking-tighter transition-all group-hover:scale-105 italic">{contrast.toFixed(2)}:1</span>
                <span className="text-[10px] text-zinc-500 mt-4 font-black uppercase tracking-widest italic opacity-70">Mathematical Contrast Ratio</span>
             </div>

             <div className="grid grid-cols-2 gap-6 flex-1">
                {[
                  { label: "WCAG AA Normal", pass: aaNormal, desc: "Standard text at least 4.5:1" },
                  { label: "WCAG AA Large", pass: aaLarge, desc: "Large text at least 3.0:1" },
                  { label: "WCAG AAA Normal", pass: aaaNormal, desc: "Standard text at least 7.0:1" },
                  { label: "WCAG AAA Large", pass: aaaLarge, desc: "Large text at least 4.5:1" }
                ].map((item, i) => (
                  <div key={i} className={cn("p-8 rounded-3xl flex flex-col items-center justify-center text-center gap-4 border transition-all shadow-xl group/item", item.pass ? "bg-green-500/5 border-green-500/20 text-green-400 shadow-green-500/5" : "bg-red-500/5 border-red-500/20 text-red-400 shadow-red-500/5")}>
                    {item.pass ? <CheckCircle2 className="h-8 w-8 group-hover/item:scale-110 transition-transform" /> : <XCircle className="h-8 w-8 group-hover/item:scale-110 transition-transform" />}
                    <div className="space-y-1">
                      <span className="text-[11px] font-black uppercase tracking-widest block italic">{item.label}</span>
                      <span className="text-[9px] font-bold opacity-60 block italic leading-none">{item.desc}</span>
                    </div>
                  </div>
                ))}
             </div>
             <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
          </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Accessibility className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is Color Contrast?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   Color contrast is the numerical difference in luminance between two colors. In web design, this specifically refers to the readability of text (foreground) against its background. A high contrast ratio ensures that users with varying degrees of visual impairment, including color blindness and low vision, can easily perceive and interact with your content.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">WCAG 2.1 Standards</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    The Web Content Accessibility Guidelines (WCAG) define specific "Success Criteria" for contrast. Category AA is the industry standard for most corporate and government websites, requiring a ratio of 4.5:1. Category AAA represents the "Golden Standard" (7:1), designed for high-accessibility environments like healthcare and education.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">SEO Benefits</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Google's Lighthouse and Search algorithms explicitly penalize websites with poor accessibility. Low-contrast text results in poor "Readability Scores," which can negatively impact your search ranking. By ensuring all UI components meet AA standards, you're not just being inclusive—you're optimizing your site for technical SEO.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Designing for Inclusion</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Web accessibility is a legal requirement in many jurisdictions (ADA in the US, EN 301 549 in the EU). However, it's also a fundamental design principle. When you choose high-contrast colors, your website becomes easier to use for everyone—including users on mobile devices in direct sunlight or people using older monitors with poor color reproduction. Our Checker helps you find the "mathematical sweet spot" where beauty meets functionality.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Zap className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Accessibility Pro-Tip:</p>
                        "If your brand color fails AA compliance, don't discard it. Instead, use a darker shade for the text or a lighter shade for the background. Often a subtle 10% shift in luminance is enough to jump from a 'Fail' to an 'AA Pass' without losing brand identity."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Binary pass/fail indicators for simplified WCAG auditing.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Eye className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Live visual simulation of text readability across palettes.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Lightbulb className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Instant luminence calculation for high-precision design systems.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Contrast FAQ: Accessibility Mastery</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "What is the minimum ratio for standard text?", a: "WCAG Level AA requires a 4.5:1 ratio for normal text. For larger text (18pt or 14pt bold and up), the requirement is slightly lower at 3.0:1." },
                    { q: "Is AAA compliance mandatory?", a: "Unless you are building government or healthcare portals, AAA is usually optional but recommended for critical information like navigation and error messages." },
                    { q: "How does luminance work?", a: "Luminance is the relative brightness of a color, measured from 0 (black) to 1 (white). The contrast ratio is calculated by comparing these two brightness values mathematically." },
                    { q: "Should I check placeholder text too?", a: "Yes. Placeholder text in forms often fails contrast checks. It must still be readable to ensure all users can understand the input requirements." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Compliance Query {i+1}</h4>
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
