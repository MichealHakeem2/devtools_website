import { useSeo } from "../../hooks/useSeo";
import { Link } from "react-router-dom";
import { Target, CheckCircle2, AlertCircle, Sparkles, ArrowLeft, Layers, Terminal, Search, UserPlus } from "lucide-react";

export function AtsOptimization() {
  useSeo("Mastering the ATS 2026 - How to Pass Resume Filters - QuickDevToolsHub", "A complete guide on optimizing your resume for Applicant Tracking Systems. Learn how keyword density, formatting, and AI heuristics affect your CV grade.");

  return (
    <div className="max-w-4xl mx-auto py-16 px-6 space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header */}
      <section className="space-y-6 text-center">
        <Link to="/guides" className="inline-flex items-center gap-2 text-[10px] font-black text-indigo-500 uppercase tracking-widest italic mb-8 hover:translate-x-[-10px] transition-all"><ArrowLeft className="h-4 w-4" /> Back to Manifest</Link>
        <div className="h-20 w-20 rounded-[2.5rem] bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto shadow-2xl transition-transform hover:rotate-12"><Target className="h-10 w-10 text-indigo-500" /></div>
        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">Mastering the <span className="text-indigo-500">ATS</span></h1>
        <p className="text-xl text-zinc-500 font-medium italic border-l-4 border-indigo-500/20 pl-8 max-w-2xl mx-auto">The ultimate blueprint for engineering your resume to pass automated filters and land interview invitations in the 2026 job market.</p>
      </section>

      {/* Main Content */}
      <article className="prose dark:prose-invert prose-zinc max-w-none space-y-12">
        <section className="space-y-8 bg-zinc-50 dark:bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-100 dark:border-zinc-800 transition-all hover:bg-white dark:hover:bg-zinc-900 shadow-sm group">
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic group-hover:text-indigo-500 transition-colors">What is an Applicant Tracking System?</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium italic">
            An Applicant Tracking System (ATS) is a sophisticated software application that recruiters and HR departments use to handle recruitment needs. In modern enterprise environments, up to 95% of Fortune 500 companies use an ATS to screen through thousands of resumes. These systems scan your document for specific keywords, skills, and formatting cues to determine if you are a "match" for a vacancy before a human eye ever sees your profile.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
             <div className="p-8 bg-white dark:bg-zinc-950 rounded-[2rem] border border-zinc-100 dark:border-zinc-900 space-y-4">
                <h4 className="text-xs font-black text-indigo-500 uppercase italic">Goal of ATS Scoring:</h4>
                <p className="text-[11px] text-zinc-500 italic">Filter out noise and rank candidates based on keyword frequency, title matching, and structural integrity.</p>
             </div>
             <div className="p-8 bg-white dark:bg-zinc-950 rounded-[2rem] border border-zinc-100 dark:border-zinc-900 space-y-4">
                <h4 className="text-xs font-black text-emerald-500 uppercase italic">Goal for You:</h4>
                <p className="text-[11px] text-zinc-500 italic">Achieve a high 'Integrity Match' score by strategically distributing focus keywords throughout your manifest.</p>
             </div>
          </div>
        </section>

        <section className="space-y-10">
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic text-center">Three Pillars of Optimization</h2>
          <div className="grid gap-8">
            <PillarRow 
               icon={Search} 
               title="Keyword Lexicon" 
               text="It's not just about what you know—it's about how you name it. An ATS looks for exact matches. Using 'ReactJS' when the system wants 'React.js' can lower your ranking. Use our Skill Auditor tool to identify the correct industry-standard tokens." 
            />
            <PillarRow 
               icon={Layers} 
               title="Structural Integrity" 
               text="Avoid complex tables, columns, or graphic overlays. A modern ATS 'flattens' your resume into text. If your layout is too complex, the parser might misread your years of experience or current job title." 
            />
            <PillarRow 
               icon={Terminal} 
               title="The Power of Result Tokens" 
               text="Instead of saying 'I managed a team,' use 'Managed 12-person agile team, increasing velocity by 25%.' The ATS looks for numerical achievement markers to calculate candidate seniority." 
            />
          </div>
        </section>

        <section className="bg-zinc-950 p-12 rounded-[4rem] border border-zinc-800 space-y-10 relative overflow-hidden group">
           <div className="absolute inset-0 bg-indigo-500/5 blur-3xl pointer-events-none" />
           <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none relative z-10">The 2026 Content Manifest <br /> <span className="text-indigo-500 underline decoration-indigo-500/20 underline-offset-8">Blueprint</span></h2>
           <div className="space-y-6 relative z-10">
              <ManifestItem label="Header Node" value="Clean text only. No icons for Phone/Email. Just raw strings." />
              <ManifestItem label="Summary Protocol" value="3-4 lines dense with your core identity keywords (e.g., 'Full-stack Architect')." />
              <ManifestItem label="Experience Grid" value="Reverse chronological. Title first, Company second, Dates right-aligned." />
              <ManifestItem label="Skills Matrix" value="Categorized listing. Use Tiers (Languages, Frameworks, Cloud, Methodology)." />
           </div>
        </section>

        <section className="space-y-12 pb-20">
            <div className="flex items-center gap-6 p-10 bg-emerald-500/5 rounded-[3rem] border border-emerald-500/10 italic">
               <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500"><Sparkles className="h-6 w-6" /></div>
               <div>
                  <h4 className="text-sm font-black text-emerald-500 uppercase italic mb-2 tracking-widest">Final Protocol Verification:</h4>
                  <p className="text-[13px] text-zinc-500 font-medium">Use our <Link to="/resume-ats-checker" className="text-emerald-500 underline underline-offset-4 decoration-emerald-500/30">Free Resume ATS Checker</Link> to run a real-time scan of your document before sending it to a recruiter. The score you see is a mirrored reflection of how modern systems see your professional manifest.</p>
               </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
               <div className="space-y-4">
                  <h4 className="text-zinc-900 dark:text-white font-black uppercase text-xs flex items-center gap-2 italic"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Do This:</h4>
                  <ul className="text-xs text-zinc-500 space-y-3 italic list-disc pl-4">
                     <li>Use standard section headings (Experience, Education, Skills).</li>
                     <li>Export as a standard PDF or .docx file.</li>
                     <li>Mirror the language used in the job description.</li>
                  </ul>
               </div>
               <div className="space-y-4">
                  <h4 className="text-zinc-900 dark:text-white font-black uppercase text-xs flex items-center gap-2 italic"><AlertCircle className="h-4 w-4 text-rose-500" /> Avoid This:</h4>
                  <ul className="text-xs text-zinc-500 space-y-3 italic list-disc pl-4">
                     <li>Using images for contact info or skills.</li>
                     <li>Using fonts that are non-standard (stick to Inter, Roboto).</li>
                     <li>Keyword stuffing (repeating words for no reason).</li>
                  </ul>
               </div>
            </div>
        </section>
      </article>
    </div>
  );
}

function PillarRow({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-8 group">
       <div className="h-14 w-14 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 flex items-center justify-center shrink-0 group-hover:border-indigo-500/50 transition-all shadow-sm">
          <Icon className="h-6 w-6 text-indigo-500" />
       </div>
       <div className="space-y-4">
          <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">{title}</h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-bold italic">{text}</p>
       </div>
    </div>
  );
}

function ManifestItem({ label, value }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 border-b border-zinc-900 pb-4 last:border-0">
       <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] italic w-40">{label}</span>
       <span className="text-[13px] text-zinc-400 font-medium italic">{value}</span>
    </div>
  );
}
