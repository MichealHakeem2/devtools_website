import { useState, useCallback } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Sparkles, Wand2, RefreshCw, AlertCircle } from "lucide-react";
import { cn } from "../utils/cn";

const descriptors = [
  "cinematic", "hyper-realistic", "4k resolution", "concept art", "digital painting",
  "octane render", "unreal engine 5", "cyberpunk aesthetic", "vaporwave colors",
  "dramatic lighting", "depth of field", "bokeh effect", "minimalist style",
  "vaporwave colors", "intricate detail", "by greg rutkowski", "artstation style"
];

const lighting = ["golden hour", "neon glow", "soft shadows", "volumetric light", "studio lighting", "high contrast"];
const formats = ["16:9 aspect ratio", "portrait mode", "fisheye lens", "close up shot", "wide angle panorama"];

export function AiPromptGen() {
  useSeo("AI Image Prompt Generator Online - QuickDevToolsHub", "Generate high-quality AI image prompts for Midjourney, DALL-E, and Stable Diffusion. Build detailed descriptors for stunning artistic renders.");

  const [subject, setSubject] = useState("");
  const [prompt, setPrompt] = useState("");
  const [selectedTags, setSelectedTags] = useState([]);

  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const generatePrompt = useCallback(() => {
    if (!subject) return;
    const finalTags = selectedTags.length > 0 ? selectedTags.join(", ") : descriptors.sort(() => 0.5 - Math.random()).slice(0, 4).join(", ");
    setPrompt(`${subject}, ${finalTags}, high resolution, sharp focus`);
  }, [subject, selectedTags]);

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Sparkles className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">AI Image Prompt Generator</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Craft perfect prompts for AI models like Midjourney, DALL-E, or Stable Diffusion. Turn simple ideas into detailed artistic instructions with professional descriptors.
          </p>
        </div>
      </div>

      <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 md:p-8 shadow-xl space-y-8 transition-colors duration-300">
        <div className="space-y-4">
          <label className="text-sm font-semibold text-zinc-200 light:text-zinc-800 mb-2 block">Enter Your Subject</label>
          <input
            type="text"
            className="w-full bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-5 text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-lg transition-all shadow-inner"
            placeholder="e.g. A futuristic city in the clouds"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-300 light:text-zinc-700">Recommended Aesthetic Descriptors</h3>
            <button 
              onClick={() => setSelectedTags([])}
              className="text-xs text-indigo-400 hover:text-indigo-300 hover:underline"
            >
              Clear selections
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {[...descriptors, ...lighting, ...formats].map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-300",
                  selectedTags.includes(tag) 
                    ? "bg-indigo-600 text-white border-indigo-400 shadow-md transform scale-105" 
                    : "bg-zinc-950 light:bg-zinc-100 border-zinc-800 light:border-zinc-200 text-zinc-400 light:text-zinc-600 hover:border-zinc-600 light:hover:border-zinc-400"
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 flex justify-center">
          <button
            onClick={generatePrompt}
            disabled={!subject}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-10 py-4 rounded-xl font-bold transition-all shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-0.5 group"
          >
            <Wand2 className="h-5 w-5 animate-pulse" /> Generate Detailed Prompt
          </button>
        </div>

        {prompt && (
          <div className="space-y-4 pt-6 animate-in slide-in-from-bottom-2">
            <div className="flex justify-between items-center text-sm px-1">
              <label className="font-semibold text-zinc-300 light:text-zinc-700">Final AI Prompt</label>
              <CopyButton textToCopy={prompt} variant="outline" />
            </div>
            <div className="w-full bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 rounded-xl p-6 font-mono text-zinc-100 light:text-zinc-900 text-sm md:text-base leading-relaxed ring-1 ring-zinc-800/50 shadow-inner italic transition-colors duration-300">
              "{prompt}"
            </div>
          </div>
        )}
      </div>

      {/* SEO Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 transition-colors duration-300">
        <h1 className="text-2xl font-bold text-zinc-100 light:text-zinc-900 mb-6">Free Online AI Image Prompt Generator</h1>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-zinc-200 light:text-zinc-800 underline decoration-indigo-500/30 underline-offset-4 decoration-4">How it works</h2>
            <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">
              To generate a photorealistic or artistic prompt, type your core subject in the main field. You can then hand-pick specialized tags for lighting, resolution, and artistic styles. Our algorithm then compiles these into a structured string that AI tools like <strong>Midjourney</strong> or <strong>DALL-E 3</strong> understand best.
            </p>
          </div>
          <div className="space-y-4">
             <h2 className="text-xl font-bold text-zinc-200 light:text-zinc-800 underline decoration-indigo-500/30 underline-offset-4 decoration-4">Best Practices</h2>
             <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">
               For the best results, start with the most important subject first. Add descriptors like <strong>"Concept Art"</strong> or <strong>"Studio Lighting"</strong> to define the artistic mood. Avoid vague words; use our curated tags to ensure your images have depth, character, and professional polish.
             </p>
          </div>
        </div>

        <section className="mt-16 bg-zinc-950 light:bg-zinc-50 border border-zinc-900 light:border-zinc-200 p-8 rounded-2xl transition-colors duration-300">
            <h3 className="text-lg font-bold text-zinc-100 light:text-zinc-800 mb-6">FAQ: Common AI Prompt Questions</h3>
            <div className="grid sm:grid-cols-2 gap-8">
                <div>
                    <h4 className="font-semibold text-zinc-200 light:text-zinc-800 mb-2">Can I use this for Stable Diffusion?</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-xs">Yes! These prompts are designed to be weight-neutral and compatible with most text-to-image models including Stable Diffusion, SDXL, and Adobe Firefly.</p>
                </div>
                <div>
                     <h4 className="font-semibold text-zinc-200 light:text-zinc-800 mb-2">Is the prompt generation free?</h4>
                     <p className="text-zinc-400 light:text-zinc-600 text-xs">Absolutely. QuickDevToolsHub provides all AI utility tools 100% free with no account creation needed.</p>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
