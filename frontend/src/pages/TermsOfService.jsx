import { useSeo } from "../hooks/useSeo";
import { Scale, ShieldAlert, Cpu, Heart, CheckCircle2, AlertTriangle, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

export function TermsOfService() {
  useSeo("Terms of Service - Usage Protocol QuickDevToolsHub", "The governing manifest for using QuickDevToolsHub utilities. Read our usage protocols, liability waivers, and professional service terms.");

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 space-y-24 transition-all duration-1000">
      {/* Hero Header */}
      <section className="text-center space-y-8 animate-in fade-in slide-in-from-top-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] uppercase font-black tracking-widest italic animate-pulse">
           <Scale className="h-4 w-4" /> Usage Manifest v1.0
        </div>
        <h1 className="text-4xl md:text-8xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
          Legal <span className="text-rose-500 underline decoration-8 decoration-rose-500/10 underline-offset-8">Protocol</span>
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto text-lg md:text-xl font-medium leading-relaxed italic border-l-4 border-rose-500/20 pl-8 text-left md:text-center">
          By accessing QuickDevToolsHub, you enter into a binding protocol to use our utilities responsibly and within the specified parameters.
        </p>
      </section>

      {/* Main Content Sections */}
      <div className="grid lg:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 leading-neutral italic">
         <div className="p-8 md:p-12 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] md:rounded-[4rem] space-y-10 shadow-xl group transition-all hover:bg-zinc-900">
            <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic border-b border-zinc-100 dark:border-zinc-900 pb-8 flex items-center gap-4 transition-colors group-hover:text-rose-500">
               <div className="h-10 w-10 flex items-center justify-center bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-2xl group-hover:scale-110 group-hover:rotate-12 transition-transform shadow-lg"><Scale className="h-5 w-5" /></div>
               Usage Agreement
            </h2>
            <div className="space-y-6">
               <p>
                 QuickDevToolsHub grants you a personal, non-exclusive, non-transferable license to utilize our web-based tools for your individual professional and personal needs. Access is provided free of charge under the condition of lawful, non-malicious interaction.
               </p>
               <h4 className="text-rose-500 font-black uppercase tracking-widest text-[10px] italic">Strict Protocols:</h4>
               <ul className="space-y-4">
                  <li className="flex items-start gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" /> No automated scraping of tool endpoints.</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" /> No reverse engineering of client-side binaries.</li>
                  <li className="flex items-start gap-3"><CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" /> No usage for malicious data generation or exploitation.</li>
               </ul>
            </div>
         </div>

         <div className="p-8 md:p-12 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] md:rounded-[4rem] space-y-10 shadow-xl group transition-all hover:bg-zinc-900">
            <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic border-b border-zinc-100 dark:border-zinc-900 pb-8 flex items-center gap-4 transition-colors group-hover:text-amber-500">
               <div className="h-10 w-10 flex items-center justify-center bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-2xl group-hover:scale-110 group-hover:rotate-12 transition-transform shadow-lg"><ShieldAlert className="h-5 w-5" /></div>
               Liability Manifest
            </h2>
            <div className="space-y-6">
               <p className="font-bold underline decoration-amber-500/30 decoration-8 underline-offset-8">
                  Disclaimer: "AS IS" Logic Allocation.
               </p>
               <p>
                  Our AI career tools (Resume Checker, CV Analyzer, Job Matcher) provide algorithmic approximations based on current recruitment trends. We offer zero guarantee of employment or interview success resulting from the use of our platform.
               </p>
               <div className="p-6 bg-amber-500/5 border border-amber-500/10 rounded-3xl italic text-xs leading-loose font-bold uppercase opacity-80">
                  "QuickDevToolsHub is not liable for data interpretation, professional outcomes, or technical variances across browser environments."
               </div>
            </div>
         </div>
      </div>

      <section className="bg-zinc-50 dark:bg-zinc-900/50 p-8 md:p-16 rounded-[2.5rem] md:rounded-[4.5rem] border border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-center gap-16 group hover:bg-white dark:hover:bg-zinc-900 transition-all duration-700">
         <div className="h-32 w-32 rounded-[3rem] bg-zinc-900 dark:bg-white border border-zinc-800 dark:border-zinc-200 flex items-center justify-center shrink-0 shadow-2xl group-hover:scale-110 transition-transform">
            <Cpu className="h-12 w-12 text-white dark:text-zinc-900 animate-pulse" />
         </div>
         <div className="space-y-8 flex-1">
            <h2 className="text-4xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic decoration-rose-500 decoration-8 underline underline-offset-[12px]">WARRANTY WAIVER</h2>
            <p className="text-sm font-medium italic leading-loose">
               QuickDevToolsHub operates without warranties of any kind—express or implied—including, but not limited to, merchantability, fitness for a particular purpose, and non-infringement. We reserve the right to modify tool datasets, logic parameters, and access protocols at any time without notice to maintain system architectural integrity.
            </p>
         </div>
      </section>

      {/* AdSense Compliance Section */}
      <section className="max-w-3xl mx-auto space-y-12">
          <div className="flex flex-col items-center gap-6 text-center">
             <div className="h-12 w-12 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full flex items-center justify-center shadow-inner"><HelpCircle className="h-6 w-6 text-zinc-400" /></div>
             <h3 className="text-lg font-black text-zinc-900 dark:text-white uppercase tracking-widest italic">User Governance & AdSense</h3>
             <p className="text-xs text-zinc-500 italic leading-relaxed">
                By using our platform, you acknowledge that our third-party advertising partners (like Google AdSense) are governed by their own specific terms. Any interaction with advertisements served through our platform occurs under the governance of the respective advertiser.
             </p>
          </div>
          
          <div className="pt-12 border-t border-zinc-100 dark:border-zinc-900 grid grid-cols-2 md:grid-cols-4 gap-8">
             <TermFeature icon={AlertTriangle} title="No Liability" />
             <TermFeature icon={Cpu} title="Browser Native" />
             <TermFeature icon={Heart} title="Free Forever" />
             <TermFeature icon={Scale} title="GDPR Aware" />
          </div>
      </section>

      <section className="text-center pb-20">
         <p className="text-[10px] font-black uppercase text-zinc-400 italic tracking-[0.3em] opacity-50 mb-8">End of Legal Manifest Protocol</p>
         <Link to="/" className="inline-flex items-center gap-3 text-rose-500 font-black uppercase tracking-widest text-[11px] italic bg-rose-500/5 px-8 py-3 rounded-full border border-rose-500/10 hover:bg-rose-500/10 transition-all">
            Return to Command Center <ArrowRight className="h-3.5 w-3.5" />
         </Link>
      </section>
    </div>
  );
}

function TermFeature({ icon: Icon, title }) {
  return (
    <div className="flex flex-col items-center gap-3 group">
       <div className="h-10 w-10 flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl group-hover:border-rose-500/40 transition-all shadow-sm">
          <Icon className="h-4 w-4 text-zinc-400 group-hover:text-rose-500" />
       </div>
       <span className="text-[9px] font-black uppercase text-zinc-400 italic tracking-widest">{title}</span>
    </div>
  );
}

function ArrowRight({ className }) {
    return <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>;
}
