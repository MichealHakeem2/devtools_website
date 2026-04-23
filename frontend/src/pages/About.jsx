/* eslint-disable no-unused-vars */
import { useSeo } from "../hooks/useSeo";
import { Info, ShieldCheck, Zap, Heart, Target, Briefcase, Code, Globe, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

export function About() {
  useSeo("About QuickDevToolsHub - Our Mission & Privacy Philosphy", "Learn about QuickDevToolsHub, our mission to provide free, high-performance developer tools, and our 100% privacy-first client-side philosophy.");

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 space-y-24">
      {/* Hero Header */}
      <section className="text-center space-y-8 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-[10px] uppercase font-black tracking-widest italic animate-pulse">
           <Info className="h-4 w-4" /> Platform Manifest
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
          Everything <span className="text-indigo-500 italic">Free Forever</span>
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto text-lg md:text-xl font-medium leading-relaxed italic border-l-4 border-indigo-500/20 pl-8 text-left md:text-center">
          QuickDevToolsHub is an elite hub of high-performance developer and career utilities designed for speed, privacy, and visual excellence.
        </p>
      </section>

      {/* Mission Grid */}
      <div className="grid lg:grid-cols-2 gap-12">
        <AboutSection title="Our Vision" icon={Target} color="indigo">
           <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed italic">
              We believe that professional-grade tools shouldn't come at the cost of your privacy or your budget. QuickDevToolsHub was built to fill the gap between complex enterprise software and sketchy, ad-bloated utility sites. 
           </p>
           <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed italic mt-4 font-bold">
              Our mission is to provide every developer and job seeker with a "local-first" toolbox that works instantly in the browser.
           </p>
        </AboutSection>

        <AboutSection title="Why QuickDevToolsHub?" icon={Zap} color="emerald">
           <ul className="space-y-4">
              <li className="flex items-start gap-4">
                 <div className="h-6 w-6 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-500 font-black text-[10px]">01</div>
                 <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Zero-Server Policy**: Your data (resumes, JSON, secrets) never hits our servers.</p>
              </li>
              <li className="flex items-start gap-4">
                 <div className="h-6 w-6 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-500 font-black text-[10px]">02</div>
                 <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**High Performance**: Minimal bloat, zero trackers, and lightning-fast initialization.</p>
              </li>
              <li className="flex items-start gap-4">
                 <div className="h-6 w-6 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-500 font-black text-[10px]">03</div>
                 <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Community Driven**: Free forever for developers and job seekers globally.</p>
              </li>
           </ul>
        </AboutSection>
      </div>

      {/* Trust Pillars */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 rounded-[2.5rem] md:rounded-[5rem] p-8 md:p-16 border border-zinc-200 dark:border-zinc-800 space-y-12 group hover:bg-white dark:hover:bg-zinc-900 transition-all duration-1000 text-center">
         <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic">Foundational Pillars</h2>
         <div className="grid md:grid-cols-3 gap-12">
            <PillarCard icon={ShieldCheck} title="Privacy Manifest" text="Calculations are handled locally. Your data manifest never leaves your browser sandbox." />
            <PillarCard icon={Code} title="Professionalism" text="Built using modern React architectures with a focus on clean, high-authority UI/UX." />
            <PillarCard icon={Globe} title="Accessibility" text="Fully responsive and optimized for the global developer ecosystem." />
         </div>
      </section>

      {/* CTA */}
      <section className="bg-zinc-950 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-16 border border-zinc-800 text-center space-y-10 shadow-2xl relative overflow-hidden group">
         <div className="absolute inset-0 bg-indigo-500/5 blur-3xl rounded-full" />
         <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter italic relative z-10 leading-tight">Join the Privacy Revolution</h2>
         <p className="text-zinc-400 max-w-2xl mx-auto font-medium leading-loose italic relative z-10 text-sm md:text-base">
            Stop uploading your data to third-party servers. Switch to a local-first workflow today.
         </p>
         <div className="flex flex-wrap justify-center gap-6 relative z-10">
            <Link to="/" className="px-10 py-5 bg-white text-black rounded-[2rem] font-black text-xs uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all shadow-2xl flex items-center gap-4">
               Explore Tools <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="px-10 py-5 bg-zinc-800 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all border border-zinc-700 flex items-center gap-4">
               Get in Touch <MessageSquare className="h-4 w-4" />
            </Link>
         </div>
      </section>
    </div>
  );
}

function AboutSection({ title, icon: IconComponent, color, children }) {
  const colorClass = {
    indigo: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  }[color];

  return (
    <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-12 space-y-8 shadow-xl group">
      <h3 className="text-xl md:text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter flex items-center gap-6 italic border-b border-zinc-100 dark:border-zinc-900 pb-8">
        <div className={`h-10 w-10 md:h-12 md:w-12 rounded-[1rem] md:rounded-[1.5rem] flex items-center justify-center border ${colorClass}`}>
          <IconComponent className="h-6 w-6" />
        </div>
        {title}
      </h3>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

function PillarCard({ icon: IconComponent, title, text }) {
  return (
    <div className="space-y-6 group">
       <div className="h-16 w-16 rounded-[2rem] bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-sm">
          <IconComponent className="h-7 w-7 text-indigo-500" />
       </div>
       <h4 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">{title}</h4>
       <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium italic leading-relaxed">{text}</p>
    </div>
  );
}

function ArrowRight({ className }) {
    return <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>;
}
