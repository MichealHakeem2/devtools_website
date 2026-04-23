import { useSeo } from "../../hooks/useSeo";
import { Link } from "react-router-dom";
import { ShieldCheck, Lock, EyeOff, ShieldAlert, ArrowLeft, RefreshCcw, Terminal, Globe, ServerIcon } from "lucide-react";

export function SecureDataHandling() {
  useSeo("Browser Privacy & Secure Data Handling - QuickDevToolsHub", "A deep-dive into how we handle your data locally. Learn why client-side processing is the gold standard for developer privacy and security.");

  return (
    <div className="max-w-4xl mx-auto py-16 px-6 space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header */}
      <section className="space-y-6 text-center">
        <Link to="/guides" className="inline-flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest italic mb-8 hover:translate-x-[-10px] transition-all"><ArrowLeft className="h-4 w-4" /> Back to Manifest</Link>
        <div className="h-20 w-20 rounded-[2.5rem] bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-2xl transition-transform hover:rotate-12"><ShieldCheck className="h-10 w-10 text-emerald-500" /></div>
        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">The <span className="text-emerald-500">Privacy</span> Node</h1>
        <p className="text-xl text-zinc-500 font-medium italic border-l-4 border-emerald-500/20 pl-8 max-w-2xl mx-auto">Understanding the architecture of Local-First execution and why your professional tokens should never leave your browser sandbox.</p>
      </section>

      {/* Content */}
      <article className="prose dark:prose-invert prose-emerald max-w-none space-y-16">
        <section className="space-y-8 bg-zinc-50 dark:bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-100 dark:border-zinc-800 transition-all hover:bg-white dark:hover:bg-zinc-900 shadow-sm group">
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic group-hover:text-emerald-500 transition-colors">Why Local-First Matters?</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium italic">
            In the current engineering landscape, data is the most valuable manifest. Most "free online tools" are actually data harvesting nodes. They collect your CVs, your project configurations, and your JWT tokens to build profiles and sell analytics. At QuickDevToolsHub, we've architected a different protocol: **Local-First Execution**.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
             <div className="p-8 bg-white dark:bg-zinc-950 rounded-[2rem] border border-zinc-100 dark:border-zinc-900 space-y-4">
                <div className="h-10 w-10 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-500 mb-4"><ServerIcon className="h-5 w-5" /></div>
                <h4 className="text-xs font-black text-rose-500 uppercase italic">Cloud-Based Risk:</h4>
                <p className="text-[11px] text-zinc-500 italic">Data is sent over HTTP to a server, processed in a central DB, and potentially logged. This creates an interception vector and a permanent storage risk.</p>
             </div>
             <div className="p-8 bg-white dark:bg-zinc-950 rounded-[2rem] border border-zinc-100 dark:border-zinc-900 space-y-4">
                <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4"><ShieldCheck className="h-5 w-5" /></div>
                <h4 className="text-xs font-black text-emerald-500 uppercase italic">QuickDev Optimizer:</h4>
                <p className="text-[11px] text-zinc-500 italic">Engine logic runs in your browser's V8 thread. No request is made to our backend. Your secrets remain on your RAM, and vanish when you close the tab.</p>
             </div>
          </div>
        </section>

        <section className="space-y-12">
           <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic text-center">Safety Protocols for Engineers</h2>
           <div className="space-y-6">
              <SafetyBlock 
                icon={EyeOff} 
                title="JWT & Secret Integrity" 
                text="Never use a JWT debugger that isn't client-side. JWTs contain your user identity and session tokens. If captured, an attacker can impersonate you instantly. Our JWT Decoder is audited to be 100% serverless."
              />
              <SafetyBlock 
                icon={RefreshCcw} 
                title="PDF & Resume Sanitization" 
                text="Resumes contain your phone, email, and address. Our ATS scanner processes the document structural manifest locally. We do not store, index, or parse your identity for advertising purpose."
              />
              <SafetyBlock 
                icon={Terminal} 
                title="Heuristic Analysis node" 
                text="Our AI-like logic for career tools uses locally-running heuristic patterns. This means we achieve high-authority analysis without needing to send your unique career story to a central LLM server."
              />
           </div>
        </section>

        <section className="bg-zinc-950 p-12 rounded-[4rem] border border-zinc-800 space-y-10 relative overflow-hidden group text-center">
           <div className="absolute inset-0 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
           <Lock className="h-16 w-16 text-emerald-500 mx-auto mb-4 animate-pulse" />
           <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none relative z-10">Absolute Zero <br /><span className="text-emerald-500 underline decoration-8 decoration-emerald-500/20 underline-offset-8">Persistance</span></h2>
           <p className="text-sm text-zinc-500 max-w-xl mx-auto leading-loose italic relative z-10 font-bold">
              When we say 'Free and Private', we mean it. The QuickDevToolsHub architecture is designed to be the definitive 'Privacy Node' for the modern developer workflow.
           </p>
        </section>

        <section className="space-y-10 pb-20">
            <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">Global Privacy Manifest Checklist:</h2>
            <div className="grid md:grid-cols-3 gap-6">
               <ChecklistCard icon={Globe} title="GDPR Ready" text="Because we store nothing, we are inherently compliant with global data protection protocols." />
               <ChecklistCard icon={ShieldAlert} title="Zero Trackers" text="We don't use identity trackers or cross-site cookies. Pure utility manifest only." />
               <ChecklistCard icon={RefreshCcw} title="Ephemeral" text="Everything exists in your session state. A refresh is a complete data wipe." />
            </div>
        </section>
      </article>
    </div>
  );
}

function SafetyBlock({ icon: Icon, title, text }) {
  return (
    <div className="flex flex-col md:flex-row gap-8 p-10 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-[3rem] shadow-sm transition-all hover:bg-zinc-50 dark:hover:bg-zinc-900 group">
       <div className={`h-16 w-16 rounded-[1.5rem] flex items-center justify-center border text-emerald-500 bg-emerald-500/10 border-emerald-500/20 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all shrink-0`}>
          <Icon className="h-8 w-8" />
       </div>
       <div className="space-y-4">
          <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">{title}</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-500 leading-relaxed font-medium italic border-l-2 border-emerald-500/20 pl-6">{text}</p>
       </div>
    </div>
  );
}

function ChecklistCard({ icon: Icon, title, text }) {
  return (
    <div className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 space-y-4 shadow-inner relative overflow-hidden group hover:bg-white dark:hover:bg-zinc-950 transition-all">
       <div className="absolute top-0 right-0 p-6 opacity-[0.05] group-hover:scale-125 transition-transform duration-[2s]"><Icon className="h-20 w-20" /></div>
       <h4 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest italic">{title}</h4>
       <p className="text-[11px] text-zinc-500 dark:text-zinc-500 leading-relaxed font-medium italic">{text}</p>
    </div>
  );
}
