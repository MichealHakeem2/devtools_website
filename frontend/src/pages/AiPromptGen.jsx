import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { Sparkles, Wand2, RefreshCw, Layers, ShieldCheck, TrendingUp, Search, Zap, Lightbulb, MessageSquare } from "lucide-react";

export function AiPromptGen() {
  useSeo("Premium AI Art Prompt Generator Online Online Free - QuickDevToolsHub", "Generate high-quality art prompts for Midjourney, DALL-E, and Stable Diffusion. Build highly descriptive, stylized prompts using professional modifiers and artistic styles instantly.");

  const [subject, setSubject] = useState("");
  const [tags, setTags] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);

  const styleTags = [
    "Cyberpunk", "Vaporwave", "Cinematic Lighting", "8k Resolution", 
    "Unreal Engine 5", "Photorealistic", "Surrealism", "Digital Art",
    "Oil Painting", "Minimalist", "Hyper-detailed", "Macro Photography"
  ];

  const toggleTag = (tag) => {
    setTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const generate = () => {
    if (!subject) return;
    setGenerating(true);
    setTimeout(() => {
        const res = `${subject}, ${tags.join(", ")}, highly detailed, masterpiece, trending on artstation, sharp focus, intricate professional design, volumetric lighting, gold ratio composition --ar 16:9 --v 6`;
        setPrompt(res);
        setGenerating(false);
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <Wand2 className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">AI Art Prompt Architect</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Unlock the full potential of Generative AI. Construct hyper-descriptive prompts that transform simple ideas into stunning high-resolution masterpieces.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr,450px] gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 space-y-10 shadow-2xl transition-all">
          <div className="space-y-6">
            <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2"><MessageSquare className="h-4 w-4" /> Core Image Concept</label>
                <span className="text-[10px] font-black text-indigo-500 uppercase italic">Subject Focus</span>
            </div>
            <textarea
              className="w-full h-32 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] p-8 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-inner font-medium italic leading-relaxed"
              placeholder="e.g. A majestic cybernetic lion guarding a neon forest..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Layers className="h-4 w-4" /> Artistic Style Modifiers</label>
            <div className="flex flex-wrap gap-2">
              {styleTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tags.includes(tag) ? "bg-indigo-600 text-white shadow-lg scale-105" : "bg-zinc-50 dark:bg-zinc-950 text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:text-indigo-500"}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generate}
            disabled={generating || !subject}
            className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-4 transition-all shadow-2xl active:scale-95 disabled:opacity-50"
          >
            {generating ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5" />}
            {generating ? "Engineering Prompt..." : "Synthesize AI Prompt"}
          </button>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 flex flex-col shadow-inner relative overflow-hidden group min-h-[500px]">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-zinc-900 italic">
                <h3 className="font-black flex items-center gap-3 text-zinc-500 uppercase tracking-widest text-[10px] opacity-70">
                  <Zap className="h-4 w-4" /> Structural Result
                </h3>
                {prompt && <CopyButton textToCopy={prompt} variant="outline" className="border-zinc-800" />}
            </div>
            <pre className="flex-1 w-full bg-transparent text-sm text-indigo-400 font-serif leading-relaxed outline-none whitespace-pre-wrap select-all transition-all italic p-2">
              {prompt || "// Constructed prompt will appear here after synthesis..."}
            </pre>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-colors pointer-events-none"></div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Search className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">The Art of Prompting</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    AI Prompting is more than just describing an image; it's about providing a structural framework that a model like Midjourney or DALL-E 3 can interpret with precision. By using specific artistic modifiers, technical camera settings (like 'Macro' or 'Wide Angle'), and lighting descriptions, you direct the AI's internal attention to specific textures, colors, and compositions.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Styles & Modifiers</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    The difference between a generic image and a masterpiece often lies in the descriptive 'Modifiers'. Our generator includes high-intent tags like <strong>Unreal Engine 5</strong> (for 3D fidelity), <strong>Vaporwave</strong> (for a specific color palette), and <strong>Cinematic Lighting</strong> (for depth). These terms act as "weighted vectors" that pull the generative results toward professional-grade quality.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Platform Specifics</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Each generative platform has its own "syntax". Midjourney excels with negative prompts and aspect ratio flags like <code>--ar 16:9</code>, while Stable Diffusion responds better to detailed "Danbooru-style" tags. Our generator automatically appends high-value technical suffixes to ensure your prompts are ready for state-of-the-art production environments instantly.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Photorealism</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        To achieve photorealistic results, you must think like a photographer. Our architect encourages you to define the subject first, then layer on the technical specs. Using words like 'volumetric lighting', 'ray tracing', and 'high contrast' helps the model simulate physical light properties more accurately. This method reduces the "AI Smudge" often found in low-quality prompts and results in crisp, usable assets for web design or concept art.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Prompting Pro-Tip:</p>
                        "The order of words matters. AI models usually give more 'Weight' to the first five words of a prompt. Always put your primary subject at the very beginning to ensure the model captures the core intent before being influenced by style modifiers."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Optimized for high-quality v6 Midjourney and DALL-E 3 models.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Lightbulb className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Includes negative prompt theory to reduce artifacts and distortions.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><RefreshCw className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Mass-modifier selection for rapid concept iteration and testing.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Prompting FAQ: Better AI Generations</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "What are 'Artist Modifiers'?", a: "These are names of famous artists (e.g., 'Greg Rutkowski' or 'Salvador Dali') used to simulate their specific lighting, brushwork, or thematic style within an AI-generated image." },
                    { q: "Why add '8k resolution' if it's not real 8k?", a: "These technical terms signal to the model that you want a 'high-fidelity' look. The model associates these words with clean, sharp training data, resulting in higher perceptual quality." },
                    { q: "Does word count affect the result?", a: "Yes. Too few words result in generic images; too many words can 'confuse' the model, leading to a loss of subject focus. Aim for 30-70 descriptive words for optimal results." },
                    { q: "How do aspect ratios work?", a: "Using flags like --ar 16:9 (Widescreen) or --ar 9:16 (Vertical/Mobile) changes the framing of the image, allowing for better composition of landscapes or portraits." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Architect Query {i+1}</h4>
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

function CheckCircle2({ className }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
  );
}
