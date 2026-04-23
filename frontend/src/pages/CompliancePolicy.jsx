import { useSeo } from "../hooks/useSeo";
import { Link } from "react-router-dom";
import { ShieldCheck, Info, Globe, Lock, Activity, EyeOff, ShieldAlert, Cpu } from "lucide-react";

export function CompliancePolicy() {
  useSeo("Privacy Policy - QuickDevToolsHub Local-First Promise", "Read our privacy-first manifest. QuickDevToolsHub never stores, logs, or transmits your private data. All calculations occur locally in your browser.");

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 space-y-24 transition-all duration-1000">
      {/* Hero Header */}
      <section className="text-center space-y-8 animate-in fade-in slide-in-from-top-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] uppercase font-black tracking-widest italic animate-pulse">
           <ShieldCheck className="h-4 w-4" /> 100% Client-Side Manifest
        </div>
        <h1 className="text-4xl md:text-8xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
          Privacy <span className="text-emerald-500 underline decoration-8 decoration-emerald-500/10 underline-offset-8">Protocol</span>
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto text-lg md:text-xl font-medium leading-relaxed italic border-l-4 border-emerald-500/20 pl-8 text-left md:text-center">
          At QuickDevToolsHub, we believe your data belongs to you. Our architecture is built to ensure that no private data ever enters our server infrastructure.
        </p>
      </section>

      {/* Policy Sections */}
      <div className="grid lg:grid-cols-2 gap-12">
        <PolicyBox title="Data Sovereignity" icon={Lock} color="emerald">
           <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed italic">
              Unlike traditional SaaS platforms, QuickDevToolsHub operates on a **Local-First** model. Whether you are using our Resume Checker, JSON Formatter, or Password Generator, the logic executes entirely within your browser's V8 engine.
           </p>
           <div className="mt-8 p-6 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl space-y-4">
              <h4 className="font-black text-xs uppercase text-zinc-900 dark:text-white italic tracking-widest leading-none mb-1">Our Promise:</h4>
              <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 italic">"We do not store, log, or process user data on our servers. Period."</p>
           </div>
        </PolicyBox>

        <PolicyBox title="Analytics & Metadata" icon={Activity} color="indigo">
           <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed italic">
              We collect anonymous, high-level usage metadata to improve our high-performance utilities. This includes:
           </p>
           <ul className="space-y-4 mt-6">
              <li className="flex items-center gap-4 text-sm font-bold text-zinc-500 dark:text-zinc-400 italic transition-all hover:translate-x-1">
                 <div className="h-2 w-2 rounded-full bg-indigo-500 shrink-0" /> Aggregate Page Impressions
              </li>
              <li className="flex items-center gap-4 text-sm font-bold text-zinc-500 dark:text-zinc-400 italic transition-all hover:translate-x-1">
                 <div className="h-2 w-2 rounded-full bg-indigo-500 shrink-0" /> Feature Interaction Heatmaps
              </li>
              <li className="flex items-center gap-4 text-sm font-bold text-zinc-500 dark:text-zinc-400 italic transition-all hover:translate-x-1">
                 <div className="h-2 w-2 rounded-full bg-indigo-500 shrink-0" /> System Latency Metrics
              </li>
           </ul>
        </PolicyBox>

        <PolicyBox title="Third-Party Integrations" icon={Globe} color="blue">
           <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed italic">
              We leverage Google Analytics and Microsoft Clarity for platform monitoring. These providers may use cookies to gather interaction data. For AdSense relevance, anonymous cookies help optimize your experience.
           </p>
           <div className="mt-6 p-6 bg-zinc-900 rounded-3xl border border-zinc-800 flex items-center justify-between group">
              <span className="text-[10px] font-black uppercase text-zinc-500 italic">Opt-Out Manifest Available</span>
              <ShieldAlert className="h-5 w-5 text-indigo-500 group-hover:scale-125 transition-transform" />
           </div>
        </PolicyBox>

        <PolicyBox title="Architecture Security" icon={Cpu} color="rose">
           <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed italic">
              All tools requiring documents (PDFs, Images) utilize browser-native APIs and local WASM binaries. This eliminates the "Man-in-the-Middle" risk during document parsing.
           </p>
           <div className="mt-8 flex flex-wrap gap-2">
              <span className="px-5 py-2.5 bg-rose-500/10 text-rose-500 border border-rose-500/20 text-[10px] font-black uppercase tracking-widest rounded-2xl">End-to-End Local</span>
              <span className="px-5 py-2.5 bg-rose-500/10 text-rose-500 border border-rose-500/20 text-[10px] font-black uppercase tracking-widest rounded-2xl">Zero Logs</span>
           </div>
        </PolicyBox>
      </div>

      {/* Detailed Content for AdSense */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 p-8 md:p-16 rounded-[2.5rem] md:rounded-[4.5rem] border border-zinc-200 dark:border-zinc-800 space-y-12">
         <div className="flex items-center gap-6">
            <div className="h-14 w-14 rounded-2xl bg-zinc-900 dark:bg-white flex items-center justify-center shrink-0 shadow-2xl">
               <EyeOff className="h-7 w-7 text-white dark:text-zinc-900" />
            </div>
            <h2 className="text-4xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic">Cookies & AdSense Policy</h2>
         </div>
         
         <div className="grid md:grid-cols-2 gap-16 text-sm text-zinc-600 dark:text-zinc-400 leading-neutral italic transition-all group hover:bg-white dark:hover:bg-zinc-900 p-8 rounded-[3rem]">
            <div className="space-y-6">
               <p>
                  QuickDevToolsHub partners with third-party advertising partners, including Google AdSense. These partners use cookies to serve ads based on prior visits to our site or other sites on the internet.
               </p>
               <p>
                  Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to your sites and/or other sites on the Internet.
               </p>
            </div>
            <div className="space-y-6">
               <p>
                  Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" className="text-emerald-500 underline font-black">Ads Settings</a>. Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info" className="text-emerald-500 underline font-black">www.aboutads.info</a>.
               </p>
               <p className="font-bold border-l-4 border-emerald-500/20 pl-6">
                  Important: Ad cookies only track platform interaction and intent—they NEVER have access to the data you process inside our tools.
               </p>
            </div>
         </div>
      </section>

      <section className="pb-12 text-center">
         <h4 className="text-zinc-400 font-medium italic opacity-50 mb-4">Protocol updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h4>
         <Link to="/contact" className="text-emerald-500 font-black uppercase tracking-widest text-[10px] italic hover:underline decoration-4">Request Data Manifest Information</Link>
      </section>
    </div>
  );
}

function PolicyBox({ title, icon: Icon, color, children }) {
  const colorClass = {
    emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    indigo: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    blue: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    rose: "text-rose-500 bg-rose-500/10 border-rose-500/20",
  }[color];

  return (
    <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-12 space-y-8 shadow-xl group transition-all hover:border-emerald-500/20">
      <h3 className="text-xl md:text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter flex items-center gap-6 italic border-b border-zinc-100 dark:border-zinc-900 pb-8 relative z-10 transition-colors group-hover:text-emerald-500">
        <div className={`h-10 w-10 md:h-12 md:w-12 rounded-[1rem] md:rounded-[1.5rem] flex items-center justify-center border ${colorClass} shadow-lg transition-transform group-hover:rotate-12`}>
          <Icon className="h-6 w-6" />
        </div>
        {title}
      </h3>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
