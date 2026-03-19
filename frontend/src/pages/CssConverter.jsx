import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Ruler, ArrowRightLeft } from "lucide-react";

export function CssConverter() {
  useSeo("CSS Unit Converter px to rem Online - QuickDevToolsHub", "Free online utility to convert pixels to rem or rem to pixels instantly. Standardize your CSS units for responsive web design.");

  const [px, setPx] = useState(16);
  const [rem, setRem] = useState(1);
  const [baseSize, setBaseSize] = useState(16);
  const [mode, setMode] = useState("pxToRem");

  const getRemValue = () => Number(px) / Number(baseSize);
  const getPxValue = () => Number(rem) * Number(baseSize);

  const displayPx = mode === "pxToRem" ? px : getPxValue();
  const displayRem = mode === "pxToRem" ? getRemValue() : rem;

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Ruler className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">CSS px to rem Converter</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Easily convert between pixel units and rem units based on custom root font sizes. Essential for achieving responsive web layouts across all devices.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 md:p-8 shadow-xl space-y-8 transition-colors duration-300">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-zinc-800 light:border-zinc-200">
          <div className="flex flex-col gap-2 w-full sm:w-auto">
            <label className="text-sm font-semibold text-zinc-300 light:text-zinc-700">Root Font Size (Base)</label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={baseSize}
                onChange={(e) => setBaseSize(e.target.value)}
                className="w-24 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-lg p-2.5 text-center text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
              <span className="text-zinc-500 font-mono text-sm">px</span>
            </div>
          </div>
          
          <button 
            onClick={() => setMode(mode === "pxToRem" ? "remToPx" : "pxToRem")}
            className="flex items-center gap-2 px-6 py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 transition-colors rounded-lg border border-indigo-500/20 font-medium text-sm group"
          >
            <ArrowRightLeft className="h-4 w-4 group-hover:rotate-180 transition-transform duration-500" /> Switch Direction
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-zinc-100 light:text-zinc-900">Input Value</h2>
            <div className="relative group">
              <input
                type="number"
                value={mode === "pxToRem" ? px : rem}
                onChange={(e) => mode === "pxToRem" ? setPx(e.target.value) : setRem(e.target.value)}
                className="w-full text-4xl font-bold bg-zinc-950 light:bg-white border-2 border-zinc-800 light:border-zinc-200 focus:border-indigo-500/50 rounded-2xl p-8 text-zinc-100 light:text-zinc-900 focus:outline-none transition-all shadow-inner text-center"
              />
              <span className="absolute bottom-4 right-8 text-zinc-500 font-mono text-xl uppercase font-bold tracking-widest">{mode === "pxToRem" ? "pixels" : "rem"}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-zinc-100 light:text-zinc-900">Converted Output</h2>
              <CopyButton textToCopy={mode === "pxToRem" ? `${displayRem}rem` : `${displayPx}px`} variant="outline" />
            </div>
            <div className="w-full text-4xl font-bold bg-zinc-800 light:bg-zinc-100 border-2 border-zinc-700 light:border-zinc-200 rounded-2xl p-8 text-zinc-100 light:text-zinc-900 shadow-lg text-center relative transition-colors duration-300">
              {mode === "pxToRem" ? displayRem.toFixed(3) : displayPx.toFixed(1)}
              <span className="absolute bottom-4 right-8 text-indigo-400 font-mono text-xl uppercase font-bold tracking-widest opacity-60">
                {mode === "pxToRem" ? "rem" : "pixels"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h1 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">CSS px to rem Unit Converter</h1>
          <h2 className="text-xl font-bold text-zinc-200 light:text-zinc-800">How to use our CSS Converter</h2>
          <p className="text-zinc-400 light:text-zinc-600 leading-relaxed text-sm">
            Set your root font size (usually 16 pixels by default in most browsers). Type the pixel value you wish to convert into the input field. The utility will dynamically calculate the equivalent rem value instantly. To swap directions, utilize the switch button to transform rem units back into pixels accurately.
          </p>
        </section>

        <section className="space-y-4">
            <h3 className="text-xl font-bold text-zinc-100 light:text-zinc-900 italic">Frequently Asked Questions</h3>
            <div className="space-y-6">
                <div>
                    <h4 className="font-semibold text-zinc-200 light:text-zinc-800 underline underline-offset-4 decoration-indigo-500/40">Why use rem instead of px?</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-sm mt-3">Rem (root em) units are essential for <strong>accessible design</strong>. Unlike fixed px values, rem scales with the user's browser settings. This ensures your layout remains readable for users who adjust their base font sizes for better visibility.</p>
                </div>
                <div>
                    <h4 className="font-semibold text-zinc-200 light:text-zinc-800 underline underline-offset-4 decoration-indigo-500/40">What is the standard base font size?</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-sm mt-3">The overwhelming majority of modern browsers (Chrome, Firefox, Safari) utilize <strong>16px</strong> as the default root font size. However, some design systems utilize 62.5% hack (10px) to make math simpler. You can adjust the base size in the input above to match your project.</p>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
