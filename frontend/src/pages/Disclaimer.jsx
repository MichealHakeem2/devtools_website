import { useSeo } from "../hooks/useSeo";
import { Link } from "react-router-dom";
import { AlertTriangle, ShieldCheck, Scale, FileText, Info, ArrowLeft } from "lucide-react";

export function Disclaimer() {
  useSeo("Legal Disclaimer - QuickDevToolsHub Professional Boundaries", "Read our legal disclaimer. QuickDevToolsHub provides tools and guides for educational and professional utility purposes. We are not a legal, financial, or career counseling firm.");

  return (
    <div className="max-w-5xl mx-auto py-16 px-6 space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header */}
      <section className="text-center space-y-6">
        <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-black text-amber-500 uppercase tracking-widest italic mb-8 hover:translate-x-[-10px] transition-all"><ArrowLeft className="h-4 w-4" /> Return to Hub</Link>
        <div className="h-20 w-20 rounded-3xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto shadow-xl"><AlertTriangle className="h-10 w-10 text-amber-500" /></div>
        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">Legal <br /><span className="text-amber-500">Disclaimer</span></h1>
        <p className="text-zinc-500 font-medium italic border-l-4 border-amber-500/20 pl-8 max-w-xl mx-auto text-left md:text-center">Establishing the technical and professional boundaries of the QuickDevToolsHub manifest.</p>
      </section>

      {/* Main Content */}
      <article className="prose dark:prose-invert prose-amber max-w-none space-y-12 bg-white dark:bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-100 dark:border-zinc-800 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none scale-[3]"><AlertTriangle className="h-40 w-40" /></div>
        
        <section className="space-y-6 relative z-10">
          <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic flex items-center gap-4">
             <Info className="h-6 w-6 text-amber-500" /> General Information Node
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed italic">
            The information and tools provided by QuickDevToolsHub are for general informational and professional utility purposes only. All information on the Site is provided in good faith, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
          </p>
        </section>

        <section className="space-y-6 relative z-10">
          <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic flex items-center gap-4">
             <Scale className="h-6 w-6 text-amber-500" /> Professional Disclaimer
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed italic">
            QuickDevToolsHub does not contain legal, financial, or professional career advice. The career guides and tools (such as the ATS Resume Checker) are designed to provide technical insights based on industry heuristics and are not a guarantee of employment, interview success, or professional advancement. Use of or reliance on any information contained on this site is solely at your own risk.
          </p>
        </section>

        <section className="space-y-6 relative z-10">
          <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic flex items-center gap-4">
             <ShieldCheck className="h-6 w-6 text-amber-500" /> External Links Manifest
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed italic">
            The Site may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability or completeness by us. We do not warrant, endorse, guarantee, or assume responsibility for the accuracy or reliability of any information offered by third-party websites linked through the site.
          </p>
        </section>

        <section className="space-y-6 relative z-10">
          <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic flex items-center gap-4">
             <FileText className="h-6 w-6 text-amber-500" /> Technical Limitation
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed italic">
            While our tools are built for precision (local-first browser execution), technical errors or parsing discrepancies may occur due to varying file formats, document encodings, or browser environments. We are not responsible for any data loss, system errors, or professional misinterpretations arising from the use of our utility nodes.
          </p>
        </section>
      </article>

      <section className="text-center pt-8">
         <p className="text-zinc-400 text-[10px] font-black uppercase tracking-widest italic mb-4">Manifest Artifact Updated: {new Date().toLocaleDateString()}</p>
         <Link to="/contact" className="text-amber-500 font-black uppercase tracking-widest text-[11px] italic hover:underline decoration-4 decoration-amber-500/20 underline-offset-8">Request Legal Documentation</Link>
      </section>
    </div>
  );
}
