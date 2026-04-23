import { Link } from "react-router-dom";
import { useSeo } from "../hooks/useSeo";
import { 
  BookOpen, Target, ShieldCheck, Code, 
  ArrowRight, Search, FileText, Zap, 
  Sparkles, Lock, Cpu, Globe, Terminal, BarChart3,
  User, ShieldAlert
} from "lucide-react";

export function Guides() {
  useSeo("Developer & Career Guides - QuickDevToolsHub", "Expert articles on ATS optimization, web security, and coding best practices. Learn how to maximize your professional impact with our comprehensive developer guides.");

  const guides = [
    {
      id: "ats-optimization",
      title: "Mastering the ATS",
      subtitle: "The Ultimate Guide to Resume Success in 2026",
      desc: "Learn how Applicant Tracking Systems (ATS) work and exactly how to optimize your CV to pass automated filters and reach human recruiters.",
      icon: Target,
      color: "indigo",
      readTime: "8 min read",
      author: "Career Engineering Team"
    },
    {
      id: "secure-data-handling",
      title: "Browser Privacy Node",
      subtitle: "Handling Sensitive Data Securely in the Browser",
      desc: "An architectural deep-dive into how local-first tools protect your privacy and why you should never upload secrets to third-party servers.",
      icon: ShieldCheck,
      color: "emerald",
      readTime: "6 min read",
      author: "Security Protocol Team"
    },
    {
      id: "json-best-practices",
      title: "JSON Mastery",
      subtitle: "From Formatting to Production-Ready Data Structuring",
      desc: "Everything you need to know about JSON validation, minification, and schema optimization for high-performance web applications.",
      icon: Code,
      color: "blue",
      readTime: "5 min read",
      author: "Core Architecture Team"
    },
    {
      id: "seo",
      title: "SEO for Developers",
      subtitle: "Beyond Meta Tags—Engineering for Authority",
      desc: "Learn how Core Web Vitals, semantic HTML, and sitemap protocols impact your site's search visibility in the modern web.",
      icon: BarChart3,
      color: "indigo",
      readTime: "7 min read",
      author: "Growth Engineering Team"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 space-y-24">
      {/* Hero Header */}
      <section className="text-center space-y-8 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-[10px] uppercase font-black tracking-widest italic animate-pulse">
           <BookOpen className="h-4 w-4" /> Knowledge Base & Artifacts
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
          Professional <span className="text-indigo-500">Guides</span>
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto text-lg md:text-xl font-medium leading-relaxed italic border-l-4 border-indigo-500/20 pl-8 text-left md:text-center">
          Deep dives into the technical and strategic aspects of modern engineering and career development. Our guides provide the context behind our tools.
        </p>
      </section>

      {/* Guides Grid */}
      <div className="grid lg:grid-cols-3 gap-10">
        {guides.map((guide) => (
          <Link 
            key={guide.id}
            to={`/guides/${guide.id}`}
            className="group bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 flex flex-col h-full shadow-xl hover:shadow-2xl hover:shadow-indigo-500/5 transition-all duration-700 hover:-translate-y-2 relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-150 transition-transform duration-[2s] pointer-events-none`}><guide.icon className="h-48 w-48" /></div>
            
            <div className="flex justify-between items-start mb-8">
               <div className={`h-14 w-14 rounded-2xl flex items-center justify-center border transition-all ${
                 guide.color === 'indigo' ? 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20' :
                 guide.color === 'emerald' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' :
                 'text-blue-500 bg-blue-500/10 border-blue-500/20'
               }`}>
                 <guide.icon className="h-7 w-7" />
               </div>
               <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 italic bg-zinc-50 dark:bg-zinc-900 px-4 py-2 rounded-full border border-zinc-100 dark:border-zinc-800">{guide.readTime}</span>
            </div>

            <div className="space-y-4 flex-1">
              <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic leading-tight group-hover:text-indigo-500 transition-colors">{guide.title}</h2>
              <h3 className="text-xs font-black text-indigo-500 uppercase tracking-widest italic">{guide.subtitle}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium italic">{guide.desc}</p>
            </div>

            <div className="mt-10 pt-8 border-t border-zinc-50 dark:border-zinc-900 flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-[10px] font-black uppercase italic text-zinc-500 border border-zinc-200 dark:border-zinc-700">QD</div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">{guide.author}</span>
               </div>
               <div className="h-10 w-10 rounded-full bg-zinc-950 text-white flex items-center justify-center group-hover:bg-indigo-600 transition-all">
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
               </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Featured Knowledge Section */}
      <section className="bg-zinc-950 rounded-[4rem] p-16 border border-zinc-800 relative overflow-hidden group">
         <div className="absolute inset-0 bg-indigo-500/5 blur-[120px] rounded-full" />
         <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
            <div className="space-y-10">
               <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none">
                  The QuickDevTools <br /><span className="text-indigo-500 underline decoration-8 decoration-indigo-500/20 underline-offset-[12px]">Knowledge Manifest</span>
               </h2>
               <p className="text-zinc-400 font-medium leading-loose italic">
                  Our documentation and guides are more than just tutorials. They are the artifacts of our engineering culture, focused on transparency, security, and the empowerment of the global developer community. 
               </p>
               <div className="grid sm:grid-cols-2 gap-6">
                  <KnowledgeFact icon={Lock} title="E2E Local Execution" text="Every algorithm we document runs exclusively in your browser sandbox." />
                  <KnowledgeFact icon={Globe} title="Open Standards" text="We adhere to RFC-6486 and global privacy standards for all data manifestations." />
               </div>
            </div>
            <div className="p-12 bg-zinc-900/50 rounded-[3rem] border border-zinc-800 italic space-y-8 shadow-2xl relative rotate-2 group-hover:rotate-0 transition-transform duration-700">
               <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center text-black shadow-xl"><Sparkles className="h-6 w-6" /></div>
               <h3 className="text-2xl font-black text-white uppercase tracking-tight italic">Why we share expertise?</h3>
               <p className="text-sm text-zinc-500 leading-relaxed font-medium italic">
                  In a world of black-box AI and SaaS bloatware, we provide tools *and* the knowledge to use them. We believe engineers should understand the protocols they interact with daily.
               </p>
               <div className="flex gap-4">
                  <div className="h-1.5 w-12 bg-indigo-500 rounded-full" />
                  <div className="h-1.5 w-6 bg-zinc-800 rounded-full" />
                  <div className="h-1.5 w-6 bg-zinc-800 rounded-full" />
               </div>
            </div>
         </div>
      </section>

      {/* FAQ Summary for SEO Density */}
      <section className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">Common Developer Queries</h2>
            <p className="text-zinc-500 italic font-medium">Quick answers to frequently asked technical questions.</p>
          </div>
          <div className="space-y-4">
            {[
              { q: "Is QuickDevTools actually free?", a: "Yes. Every tool and guide on our platform is 100% free with no registration hooks or hidden subscription tiers." },
              { q: "How do the AI tools work without a server?", a: "We utilize advanced client-side processing, pattern matching, and locally-executed heuristic models to interpret data like Resumes and JSON without cloud dependencies." },
              { q: "Are my resumes stored?", a: "Never. Your personal data is ephemeral. Once you close the browser tab, the data manifest is cleared from memory." }
            ].map((faq, i) => (
              <div key={i} className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 transition-all hover:bg-white dark:hover:bg-zinc-900 shadow-sm">
                <h4 className="text-lg font-black text-zinc-900 dark:text-white uppercase tracking-tight italic mb-3 flex items-center gap-4">
                  <div className="h-8 w-8 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-500 text-[10px]"><Zap className="h-4 w-4" /></div>
                  {faq.q}
                </h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-500 leading-relaxed font-medium italic ml-12">{faq.a}</p>
              </div>
            ))}
          </div>
      </section>
    </div>
  );
}

function KnowledgeFact({ icon: Icon, title, text }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <Icon className="h-4 w-4 text-indigo-500" />
        <h4 className="text-xs font-black text-white uppercase tracking-widest italic">{title}</h4>
      </div>
      <p className="text-[11px] text-zinc-500 leading-relaxed font-medium italic">{text}</p>
    </div>
  );
}
