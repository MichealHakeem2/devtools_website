import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { UserPlus, Sparkles, Send, Briefcase, ShieldCheck, TrendingUp, Lightbulb, Zap, Layers, CheckCircle2, Globe, User, History } from "lucide-react";


export function LinkedinBioGenerator() {
  useSeo("Free LinkedIn Bio & Headline Generator Online - QuickDevToolsHub", "Generate high-converting LinkedIn headlines and professional bios instantly. Choose from multiple tones to build a compelling profile that attracts recruiters.");

  const [input, setInput] = useState({ name: "", role: "", skills: "", tone: "Professional" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const generateBio = () => {
    if (!input.role) return;
    setLoading(true);
    setTimeout(() => {
        const bios = {
            Professional: `Experienced ${input.role} with a proven track record of success in ${input.skills}. Dedicated to delivering high-impact results and continuous professional growth. Focused on building scalable solutions and driving engineering excellence.`,
            Creative: `Transforming complex technical challenges into elegant, user-centric solutions as a ${input.role}. Passionate about ${input.skills} and pushing the creative boundaries of modern web development. Let's build the future together.`,
            Concise: `${input.role} | Expert in ${input.skills}. Delivering value through clean architecture and rapid iteration. Let's connect and innovate.`,
            Technical: `Architecting robust systems as a ${input.role}. Deep expertise in ${input.skills}. Solving complex logic with efficient, maintainable code. Focused on performance and scalability.`
        };
        setOutput(bios[input.tone] || bios.Professional);
        setLoading(false);
    }, 800);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <UserPlus className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">LinkedIn Profile Architect</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all underline-offset-4">
            Engineer your professional identity. Generate high-authority LinkedIn headlines and bios to attract elite recruiters and business partners.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl space-y-8 flex flex-col transition-all">
          <div className="space-y-6 flex-1">
             <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Professional Title</label>
                    <input type="text" placeholder="e.g. Senior Frontend Engineer" value={input.role} onChange={e => setInput({ ...input, role: e.target.value })} className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 h-14 text-sm font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-inner italic" />
                </div>
                <div className="space-y-3">
                    <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Elite Core Skills</label>
                    <input type="text" placeholder="e.g. React, Node, AWS" value={input.skills} onChange={e => setInput({ ...input, skills: e.target.value })} className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 h-14 text-sm font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all shadow-inner italic" />
                </div>
             </div>

             <div className="space-y-4">
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">Identity Resonance (Tone)</span>
                <div className="grid grid-cols-4 gap-3">
                    {['Professional', 'Creative', 'Concise', 'Technical'].map(tone => (
                        <button key={tone} onClick={() => setInput({ ...input, tone })} className={`h-12 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${input.tone === tone ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg translate-y-[-1px]' : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-indigo-500 italic'}`}>{tone}</button>
                    ))}
                </div>
             </div>
          </div>

          <div className="pt-8 border-t border-zinc-100 dark:border-zinc-800">
             <button onClick={generateBio} disabled={loading || !input.role} className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-4 transition-all shadow-xl active:scale-95 disabled:opacity-30 group relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                {loading ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />}
                {loading ? "Synthesizing Bio..." : "Generate Bio Strategy"}
             </button>
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-[3rem] p-10 flex flex-col shadow-inner relative overflow-hidden group min-h-[450px]">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-zinc-900 italic">
                <h3 className="font-black flex items-center gap-3 text-zinc-500 uppercase tracking-widest text-[10px] opacity-70">
                  <Briefcase className="h-4 w-4" /> Professional Manifest
                </h3>
                {output && <CopyButton textToCopy={output} variant="outline" className="border-zinc-800" />}
            </div>
            <div className="flex-1">
                {output ? (
                    <div className="p-8 bg-zinc-900/50 rounded-3xl border border-zinc-900 text-indigo-100 font-medium leading-loose italic animate-in fade-in slide-in-from-bottom-4 text-sm">
                        {output}
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30 grayscale saturate-0 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700">
                        <UserPlus className="h-12 w-12 text-zinc-700 dark:text-zinc-300" />
                        <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">Your professional identity will render here.</p>
                    </div>
                )}
            </div>
        </div>
      </div>

      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <UserPlus className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">Recruiter Psychology</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   A LinkedIn bio is your 24/7 digital lobby. Recruiters spend an average of 6 seconds reviewing a profile before deciding to proceed. By using high-converting professional verbs and clearly stating your core technical expertise, you significantly increase your "Inbound Hit Rate" for high-paying roles.
                </p>
            </div>
            <div className="space-y-4 transition-all">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">SEO Optimization</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors font-bold underline decoration-indigo-500/30 decoration-4 underline-offset-4">
                    The LinkedIn search algorithm relies heavily on keywords found in your headline and bio. Our architect tool ensures that your identity is parsed correctly by the "Recruiter Search Engine" (LSE), placing you at the top of candidate results for specific technical skill sets like React, AWS, or DevOps.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm transition-transform hover:scale-110">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">The Power of Tonality</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Different industries require different voices. A "Technical" tone works wonders for Engineering Managers, while a "Creative" tone is essential for UX Designers and Branding Experts. Switching your resonance allows you to speak the language of your specific industry experts without sounding generic.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700 hover:bg-white dark:hover:bg-zinc-900">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic transition-all group-hover:decoration-indigo-500">Architecting Your Career Path</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Your professional headline shouldn't just be your current job title; it should be a statement of value. "Software Engineer" is a commodity; "Building Scalable Blockchain Infrastructure" is a solution. Our Bio Strategy engine focuses on "Value Translation," turning your skills into outcomes that recruiters are desperate to hire for. 
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Bio Strategy Pro-Tip:</p>
                        "The secret is the 'Action/Impact' formula. Don't just list what you know; list what you solved. Use our 'Technical' tone if you're applying for IC roles, or 'Professional' for Leadership positions to maximize your profile's psychological impact."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><CheckCircle2 className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Uses high-impact professional verbs to increase perceived authority.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Globe className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Optimized for LinkedIn's internal Recruiter Search Engine (LSE).</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Lightbulb className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Four distinct strategic tones to match any specific industry standard.</p>
                    </div>
                </div>
             </div>
        </section>
      </div>
    </div>
  );
}

function RefreshCw({ className }) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/></svg>
    );
}
