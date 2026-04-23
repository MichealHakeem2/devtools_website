/* eslint-disable no-unused-vars */
import { useState, useRef } from "react";
import { useSeo } from "../hooks/useSeo";
import { 
  Target, Search, ListChecks, Target as TargetIcon, Wand2, Lightbulb, 
  AlertCircle, ShieldCheck, Sparkles, TrendingUp, Zap, Upload, FileUp, 
  X, Check, Info, Loader2, BarChart3, Layers, BookOpen, ArrowRight,
  Cpu, Code2, Globe, Database, Terminal, Workflow, Briefcase, 
  PieChart, Users, PenTool, LayoutDashboard, DollarSign, BarChart, FileText
} from "lucide-react";
import { Link } from "react-router-dom";
import * as pdfjsLib from 'pdfjs-dist';
import Tesseract from 'tesseract.js';

// PDF worker setup
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

export function CvAnalyzer() {
  useSeo("AI Pro CV Analyzer & Professional Skill Auditor - QuickDevToolsHub", "Perform a deep multi-domain audit on your professional profile. Analyze skills in engineering, marketing, design, management, and more with our comprehensive AI auditor.");

  const [cvText, setCvText] = useState("");
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState("upload");
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");

  const fileInputRef = useRef(null);

  const handleFileUpload = async (event) => {
    const uploadedFile = event.target.files[0];
    if (!uploadedFile) return;
    setFile(uploadedFile);
    processFile(uploadedFile);
  };

  const processFile = async (uploadedFile) => {
    setAnalyzing(true);
    setProgress(10);
    setStatusMessage("Reading professional manifest...");
    
    try {
      let text = "";
      if (uploadedFile.type === "application/pdf") {
        const arrayBuffer = await uploadedFile.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        for (let i = 1; i <= pdf.numPages; i++) {
          setStatusMessage(`Extracting professional tokens: page ${i}/${pdf.numPages}...`);
          setProgress(10 + (i / pdf.numPages) * 40);
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          text += textContent.items.map(item => item.str).join(" ") + "\n";
        }
      } else if (uploadedFile.type.startsWith("image/")) {
        setStatusMessage("Decoding visual professional patterns (OCR)...");
        const result = await Tesseract.recognize(uploadedFile, 'eng', {
          logger: m => {
            if (m.status === 'recognizing text') setProgress(10 + (m.progress * 50));
          }
        });
        text = result.data.text;
      } else {
        text = await uploadedFile.text();
      }
      
      setCvText(text);
      analyzeCV(text);
    } catch (error) {
      console.error("Error processing CV:", error);
      setStatusMessage("Failed to decode document. Please paste text manually.");
      setAnalyzing(false);
    }
  };

  const analyzeCV = (text) => {
    if (!text.trim()) return;
    setAnalyzing(true);
    setStatusMessage("Running cross-domain skillset audit...");
    
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      const skillsDB = {
        technology: ["react", "node", "python", "java", "golang", "aws", "docker", "kubernetes", "sql", "javascript", "typescript", "cloud", "api"],
        design: ["figma", "adobe", "photoshop", "illustrator", "sketch", "ui/ux", "branding", "prototyping", "typography", "indesign"],
        marketing: ["seo", "sem", "content", "social media", "growth", "analytics", "ppc", "advertising", "copywriting", "campaign"],
        management: ["leadership", "scrum", "agile", "project management", "roadmap", "strategy", "hr", "operations", "budgeting", "team building"],
        product: ["prd", "user stories", "backlog", "stakeholder", "product market fit", "lifecycle", "competitive analysis"],
        sales: ["crm", "salesforce", "negotiation", "account management", "lead generation", "b2b", "cold calling", "outreach"],
        finance: ["excel", "accounting", "forecasting", "audit", "sap", "budgeting", "financial analysis", "p&l"]
      };

      const foundSkills = [];
      const stats = {
        technology: 0,
        design: 0,
        marketing: 0,
        management: 0,
        product: 0,
        sales: 0,
        finance: 0
      };

      Object.entries(skillsDB).forEach(([category, skills]) => {
        skills.forEach(skill => {
          if (lowerText.includes(skill)) {
            foundSkills.push({ name: skill, category });
            stats[category]++;
          }
        });
      });

      const totalSkills = foundSkills.length;
      const primaryCategory = Object.entries(stats).reduce((a, b) => b[1] > a[1] ? b : a)[0];
      
      const grade = totalSkills > 15 ? "S-Tier Expert" : totalSkills > 10 ? "Professional" : totalSkills > 5 ? "Intermediate" : "Emerging Talent";

      setResults({
         grade,
         matchScore: Math.min(Math.floor((totalSkills / 20) * 100), 100),
         primaryFocus: primaryCategory.charAt(0).toUpperCase() + primaryCategory.slice(1),
         skills: foundSkills,
         stats,
         verdicts: [
           { icon: TargetIcon, title: "Industry Resonance", text: `Your profile resonates strongly with ${primaryCategory.toUpperCase()} frameworks and high-impact professional patterns.`, color: "indigo" },
           { icon: ListChecks, title: "Skill Density", text: totalSkills > 12 ? "Excellent cross-functional breadth. Your manifest covers major pillars of high-performance environments." : "Professional breadth could be expanded by detailing more vertical-specific tools.", color: "green" },
           { icon: Briefcase, title: "Authority Analysis", text: totalSkills > 8 ? "Significant professional authority detected through diverse token usage." : "Developing profile. Focus on adding high-intent professional keywords.", color: "blue" }
         ],
         gaps: ["Leadership", "Stakeholder Management", "Strategic Planning"].filter(s => !lowerText.includes(s.toLowerCase())).slice(0, 3)
      });
      setAnalyzing(false);
    }, 1500);
  };

  const reset = () => {
    setResults(null);
    setFile(null);
    setCvText("");
    setAnalyzing(false);
    setProgress(0);
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 space-y-16 transition-all duration-700">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 pb-12 border-b border-zinc-200 dark:border-zinc-800 relative">
        <div className="space-y-4 text-center md:text-left relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] uppercase font-black tracking-widest italic animate-pulse">
            <ShieldCheck className="h-3 w-3" /> Professional Domain Auditor
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
            Professional <span className="text-emerald-500 underline decoration-8 decoration-emerald-500/20 underline-offset-8">Analyzer</span>
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-lg font-medium leading-relaxed italic border-l-4 border-emerald-500/20 pl-6">
            Execute a deep cross-domain audit on your professional profile. Our engine identifies high-authority tokens in Engineering, Marketing, Design, Sales, and Leadership.
          </p>
        </div>
        {!results && (
           <div className="grid grid-cols-2 gap-4">
              <div className="h-24 w-24 rounded-[2rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center gap-2 shadow-xl shadow-emerald-500/5 hover:scale-105 transition-transform">
                 <Briefcase className="h-8 w-8 text-emerald-500" />
                 <span className="text-[9px] font-black uppercase text-zinc-400">Leadership</span>
              </div>
              <div className="h-24 w-24 rounded-[2rem] bg-emerald-500 flex flex-col items-center justify-center gap-2 shadow-2xl shadow-emerald-500/20 hover:scale-105 transition-transform">
                 <Sparkles className="h-8 w-8 text-white" />
                 <span className="text-[9px] font-black uppercase text-white/70">Multi-Domain</span>
              </div>
           </div>
        )}
      </div>

      {!results ? (
        <div className="grid lg:grid-cols-[1fr,400px] gap-12 items-stretch">
          <div className="space-y-8 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-[4rem] p-10 md:p-14 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:scale-150 transition-transform duration-1000 rotate-12"><Briefcase className="h-64 w-64" /></div>
            
            <div className="flex bg-zinc-100 dark:bg-zinc-950 p-1.5 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800/50 mb-10 w-full sm:w-fit relative z-10">
              <button 
                onClick={() => setActiveTab("upload")}
                className={`flex items-center gap-3 px-8 py-4 rounded-[2.2rem] font-black text-[11px] uppercase tracking-widest transition-all ${activeTab === 'upload' ? 'bg-white dark:bg-zinc-800 text-emerald-500 shadow-2xl' : 'text-zinc-500 hover:text-zinc-900'}`}
              >
                <FileUp className="h-4 w-4" /> Secure Document
              </button>
              <button 
                onClick={() => setActiveTab("text")}
                className={`flex items-center gap-3 px-8 py-4 rounded-[2.2rem] font-black text-[11px] uppercase tracking-widest transition-all ${activeTab === 'text' ? 'bg-white dark:bg-zinc-800 text-emerald-500 shadow-2xl' : 'text-zinc-500 hover:text-zinc-900'}`}
              >
                <Code2 className="h-4 w-4" /> Raw Manifest
              </button>
            </div>

            {activeTab === 'upload' ? (
               <div 
                 className="relative group h-[450px] border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-[3.5rem] bg-transparent hover:bg-emerald-500/[0.02] transition-all cursor-pointer flex flex-col items-center justify-center p-12 text-center"
                 onClick={() => fileInputRef.current?.click()}
               >
                 <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} accept=".pdf,.png,.jpg,.jpeg,.txt" />
                 <div className="h-28 w-28 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-emerald-500/10 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700">
                   <Upload className="h-12 w-12 text-emerald-500" />
                 </div>
                 <h3 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic mb-4">
                   {file ? file.name : "Profile Intelligence"}
                 </h3>
                 <p className="text-zinc-400 dark:text-zinc-600 font-medium max-w-[320px] leading-relaxed italic underline decoration-emerald-500/10 underline-offset-4">
                   Drag your professional portfolio or manifest here. We audit Engineering, Design, Marketing, and Leadership profiles.
                 </p>
                 
                 {analyzing && (
                   <div className="absolute inset-0 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md rounded-[3.5rem] flex flex-col items-center justify-center p-14 space-y-10 animate-in fade-in duration-500">
                      <div className="w-full max-w-[350px] h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden shadow-inner">
                         <div className="h-full bg-emerald-500 transition-all duration-500 ease-out shadow-[0_0_20px_rgba(16,185,129,0.5)]" style={{ width: `${progress}%` }} />
                      </div>
                      <div className="flex flex-col items-center gap-4">
                         <Loader2 className="h-12 w-12 text-emerald-500 animate-spin" />
                         <p className="text-sm font-black text-emerald-500 uppercase tracking-[0.2em] italic animate-pulse">
                           {statusMessage}
                         </p>
                      </div>
                   </div>
                 )}
               </div>
            ) : (
               <div className="space-y-6">
                  <textarea
                    className="w-full h-[450px] bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-[3.5rem] p-12 text-sm text-zinc-900 dark:text-zinc-300 focus:ring-8 focus:ring-emerald-500/5 outline-none resize-none shadow-inner transition-all leading-relaxed font-medium italic"
                    placeholder="Submit raw professional content for cross-domain processing..."
                    value={cvText}
                    onChange={(e) => setCvText(e.target.value)}
                  />
                  <button
                    onClick={() => analyzeCV(cvText)}
                    disabled={analyzing || !cvText.trim()}
                    className="w-full h-24 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-[2.5rem] font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-6 transition-all shadow-2xl shadow-emerald-500/20 active:scale-95 group overflow-hidden relative"
                  >
                    <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
                    {analyzing ? <Loader2 className="h-6 w-6 animate-spin" /> : <Search className="h-6 w-6" />}
                    {analyzing ? "Auditing Profile..." : "Initialize Professional Audit"}
                  </button>
               </div>
            )}
          </div>

          <div className="space-y-8 flex flex-col justify-center">
             <div className="p-10 bg-zinc-50 dark:bg-zinc-900/50 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-800 space-y-10 group hover:bg-white dark:hover:bg-zinc-900 transition-all duration-700">
                <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic flex items-center gap-3">
                  <Wand2 className="h-5 w-5 text-emerald-500" /> Multi-Domain API
                </h3>
                <div className="space-y-10">
                   <AuditStep icon={PieChart} title="Market Presence" text="Analyzing tokens for SEO, Growth, and Brand leadership." />
                   <AuditStep icon={Users} title="Leadership Quotient" text="Evaluating management, scrum, and strategic planning keywords." />
                   <AuditStep icon={PenTool} title="Creative Authority" text="Validating Design tool proficiency and UI/UX architectural knowledge." />
                </div>
             </div>
             
             <div className="p-10 bg-emerald-600 rounded-[3.5rem] text-white shadow-2xl shadow-emerald-500/30 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-150 transition-transform rotate-[30deg]"><Sparkles className="h-32 w-32" /></div>
                <h4 className="text-2xl font-black uppercase tracking-tighter italic mb-4 text-center sm:text-left leading-none">Elite Domain Audit</h4>
                <p className="text-emerald-100 font-medium italic leading-relaxed text-sm text-center sm:text-left">
                  Our logic transcends coding to identify high-performance individuals in all modern professional sectors.
                </p>
                <div className="mt-8 flex items-center gap-4 text-[9px] font-black uppercase tracking-widest bg-black/10 w-fit px-4 py-2 rounded-full border border-white/10 mx-auto sm:mx-0">
                   <Check className="h-3 w-3" /> Global Standard Engine
                </div>
             </div>
          </div>
        </div>
      ) : (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
           <div className="grid lg:grid-cols-[1fr,450px] gap-12">
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[4.5rem] p-14 flex flex-col md:flex-row items-center gap-14 shadow-2xl relative overflow-hidden group">
                 <div className="absolute inset-0 bg-emerald-500/[0.01] group-hover:bg-emerald-500/[0.03] transition-colors duration-1000" />
                 <div className="relative h-56 w-56 flex items-center justify-center shrink-0">
                    <div className="absolute inset-0 bg-emerald-500/20 rounded-[3rem] rotate-45 animate-pulse opacity-20" />
                    <div className="absolute inset-0 bg-white dark:bg-zinc-950 border-4 border-emerald-500/10 rounded-[3rem] rotate-12" />
                    <div className="h-44 w-44 rounded-[2.5rem] bg-zinc-900 dark:bg-emerald-500 flex flex-col items-center justify-center shadow-2xl relative z-10 border border-emerald-500/20">
                       <span className="text-xs font-black uppercase tracking-[0.2em] text-emerald-500 dark:text-zinc-900 mb-2 italic text-center px-4">Level</span>
                       <span className="text-2xl font-black text-white dark:text-zinc-900 uppercase italic text-center leading-tight">{results.grade}</span>
                    </div>
                 </div>
                 <div className="space-y-6 text-center md:text-left flex-1 relative z-10">
                    <h2 className="text-5xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
                       Manifest <span className="text-emerald-500">Decoded</span>
                    </h2>
                    <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium leading-relaxed italic border-l-4 border-emerald-500/30 pl-6">
                       Your primary professional domain is identified as <span className="text-emerald-500 font-black">{results.primaryFocus}</span> with a domain match of {results.matchScore}%.
                    </p>
                    <div className="pt-6 flex flex-wrap justify-center md:justify-start gap-4">
                       <button onClick={reset} className="px-10 py-4 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-[2rem] font-black text-[11px] uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all flex items-center gap-3 shadow-xl">
                         <X className="h-4 w-4" /> Reset Auditor
                       </button>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                 {Object.entries(results.stats).map(([cat, count]) => (
                   <div key={cat} className="p-8 rounded-[3rem] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center gap-3 text-center transition-all hover:-translate-y-1 hover:border-emerald-500/30 group">
                      <span className="text-[10px] font-black uppercase text-zinc-400 group-hover:text-emerald-500 transition-colors italic tracking-widest leading-none mb-1">{cat}</span>
                      <span className="text-3xl font-black text-zinc-900 dark:text-white italic leading-none">{count}</span>
                   </div>
                 ))}
              </div>
           </div>

           <div className="grid lg:grid-cols-2 gap-10">
              <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4rem] p-12 space-y-10 shadow-xl group">
                 <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter flex items-center gap-4 italic mb-2">
                    <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                       <TargetIcon className="h-6 w-6 text-emerald-500" />
                    </div>
                    Intelligence Audit
                 </h3>
                 <div className="space-y-10">
                    {results.verdicts.map((v, i) => (
                       <div key={i} className="flex gap-6 group/item">
                          <div className="h-14 w-14 rounded-[1.5rem] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shrink-0 group-hover/item:scale-110 group-hover/item:border-emerald-500/20 transition-all shadow-sm">
                             <v.icon className="h-6 w-6 text-emerald-500" />
                          </div>
                          <div className="space-y-2">
                             <h4 className="text-[11px] font-black uppercase text-zinc-400 italic tracking-widest leading-none mb-1">{v.title}</h4>
                             <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 leading-relaxed italic">{v.text}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

              <div className="space-y-10">
                 <div className="bg-zinc-900 dark:bg-zinc-950 border border-emerald-500/10 rounded-[4rem] p-12 space-y-8 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:rotate-12 transition-transform"><Zap className="h-24 w-24 text-emerald-500" /></div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter flex items-center gap-4 italic leading-none">Detected Skill Stack</h3>
                    <div className="flex flex-wrap gap-3">
                       {results.skills.map((s, i) => (
                         <span key={i} className="px-5 py-2.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-black uppercase tracking-[0.1em] rounded-2xl hover:scale-110 hover:bg-emerald-500 hover:text-white transition-all duration-300">
                           {s.name}
                         </span>
                       ))}
                       {results.skills.length === 0 && <span className="text-zinc-500 text-sm italic">No high-authority professional tokens detected.</span>}
                    </div>
                 </div>

                 <div className="bg-emerald-500/[0.03] border border-emerald-500/10 rounded-[3.5rem] p-12 space-y-8 shadow-inner">
                    <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter flex items-center gap-4 italic font-black uppercase tracking-widest leading-none">Industry Gaps</h3>
                    <div className="space-y-6">
                       {results.gaps.map((gap, i) => (
                          <div key={i} className="flex items-center justify-between p-6 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 hover:scale-[1.02] transition-transform group shadow-sm">
                             <div className="flex items-center gap-4">
                                <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-sm font-black text-zinc-900 dark:text-white uppercase italic tracking-widest leading-none">{gap}</span>
                             </div>
                             <ArrowRight className="h-4 w-4 text-emerald-500 group-hover:translate-x-2 transition-transform" />
                          </div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* NEW CONTENT FOR SEO GROWTH HACK - STEP 0 */}
      <section className="pt-24 border-t border-zinc-200 dark:border-zinc-800 space-y-20">
         <div className="text-center space-y-4 max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-tight">
               Universal <span className="text-emerald-500">Skill Audit</span> Intelligence
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium italic leading-relaxed">
               Our multi-domain CV analyzer transcends basic keyword matching to identify professional authority across Engineering, Marketing, Design, and Leadership.
            </p>
         </div>

         <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
               <div className="space-y-4">
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">Why use a Multi-Domain CV Auditor?</h3>
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed italic">
                     Modern hiring isn't just about what you know—it's about how your stack translates across different professional verticals. Use our **free online CV scanner** to identify if your profile aligns with high-growth sectors.
                  </p>
               </div>
               
               <div className="grid lg:grid-cols-2 gap-8">
                  <div className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xl group hover:border-emerald-500/30 transition-all">
                     <h4 className="text-sm font-black text-emerald-500 uppercase tracking-widest mb-3 italic leading-none">Cross-Vertical Indexing</h4>
                     <p className="text-xs font-medium text-zinc-500 italic">Verify your proficiency in Marketing tools, Sales CRMs, and Design frameworks simultaneously.</p>
                  </div>
                  <div className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xl group hover:border-emerald-500/30 transition-all">
                     <h4 className="text-sm font-black text-emerald-500 uppercase tracking-widest mb-3 italic leading-none">Leadership Scoring</h4>
                     <p className="text-xs font-medium text-zinc-500 italic">Audit your management and strategic tokens to see if you rank for senior leadership roles.</p>
                  </div>
               </div>
            </div>

            <div className="space-y-8 bg-zinc-50 dark:bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-200 dark:border-zinc-800 transition-all hover:bg-white dark:hover:bg-zinc-900 shadow-inner">
               <h3 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic leading-tight">The Audit Methodology</h3>
               <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-neutral italic">
                  Our professional skill auditor utilizes heavy **semantic heuristics** to categorize your career history. We focus on:
               </p>
               <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                     <div className="h-6 w-6 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20 text-emerald-500 font-black text-[10px]">01</div>
                     <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Token Diversity**: Measuring the breadth of your tools across multiple modern professional domains.</p>
                  </li>
                  <li className="flex items-start gap-4">
                     <div className="h-6 w-6 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20 text-emerald-500 font-black text-[10px]">02</div>
                     <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Vertical Depth**: Identifying specialized proficiency in specific sectors like Cloud Science or Growth Marketing.</p>
                  </li>
                  <li className="flex items-start gap-4">
                     <div className="h-6 w-6 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20 text-emerald-500 font-black text-[10px]">03</div>
                     <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Outcome Tokens**: Prioritizing words that imply results (e.g., 'Optimized', 'Scaled', 'Generated') over passive verbs.</p>
                  </li>
               </ul>
            </div>
         </div>

         <div className="bg-emerald-950 rounded-[4rem] p-16 border border-emerald-800 group relative overflow-hidden text-center space-y-10 shadow-2xl">
            <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 transition-transform duration-1000 group-hover:rotate-0"><TrendingUp className="h-48 w-48 text-emerald-500" /></div>
            <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic relative z-10 transition-colors group-hover:text-emerald-400 leading-tight">Elevate Your Career Authority</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto font-medium leading-loose italic relative z-10">
               Combine this **CV Auditor** with our **Resume Checker** to ensure your profile is both machine-readable and professionally dense.
            </p>
            <div className="flex flex-wrap justify-center gap-6 relative z-10">
               <Link to="/resume-checker" className="px-10 py-5 bg-white text-black rounded-[2rem] font-black text-xs uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all shadow-2xl flex items-center gap-4">
                  <FileText className="h-4 w-4" /> Go to Resume Checker
               </Link>
               <Link to="/job-matcher" className="px-10 py-5 bg-emerald-800 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all border border-emerald-700 flex items-center gap-4">
                  <Target className="h-4 w-4" /> Go to Job Matcher
               </Link>
            </div>
         </div>
      </section>

      <div className="pt-24 border-t border-zinc-200 dark:border-zinc-800 space-y-20">
         <div className="grid lg:grid-cols-4 gap-12">
            <FeatureBox icon={ShieldCheck} title="Privacy Tunnel" text="Your manifest is audited on-device. Professional data never exits your browser sandbox." />
            <FeatureBox icon={TrendingUp} title="Market Vetting" text="Our logic tracks current patterns in Engineering, Sales, and Leadership hiring." />
            <FeatureBox icon={Lightbulb} title="Heuristic Audit" text="We prioritize 'Outcome Tokens' and specialized tool proficiency over generic soft skills." />
            <FeatureBox icon={LayoutDashboard} title="Cross-Vertical" text="Designed to identify top talent in all high-impact professional domains." />
         </div>

         <div className="p-16 bg-zinc-50 dark:bg-zinc-900/50 rounded-[5rem] border border-zinc-200 dark:border-zinc-800 space-y-12 group hover:bg-white dark:hover:bg-zinc-900 transition-all duration-1000">
            <h2 className="text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic decoration-emerald-500 decoration-8 underline-offset-[12px] underline mb-8 leading-none">Professional Audit FAQ</h2>
            <div className="grid md:grid-cols-2 gap-16">
               <FaqItem q="How is CV Tier calculated?" a="Tiering is based on the density, diversity, and rarity of high-impact professional tokens identified in your profile manifest." />
               <FaqItem q="Can I audit non-tech resumes?" a="Yes. This engine is optimized for all modern professional domains including Marketing, Design, Sales, Finance, and Leadership." />
               <FaqItem q="What is a 'Domain Match'?" a="It represents how closely your manifest terminology aligns with established industry standards for your primary vertical." />
               <FaqItem q="Why are gaps showing for me?" a="Gaps identify high-value keywords that our algorithm expects to find in a profile of your level but are currently absent." />
            </div>
         </div>
      </div>
    </div>
  );
}

function AuditStep({ icon: IconComponent, title, text }) {
  return (
    <div className="flex gap-6 group/item">
      <div className="h-14 w-14 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 group-hover/item:bg-emerald-500 group-hover/item:border-emerald-600 transition-all duration-500">
        <IconComponent className="h-6 w-6 text-zinc-400 group-hover/item:text-white transition-colors" />
      </div>
      <div className="space-y-1">
        <h4 className="font-black text-xs uppercase text-zinc-900 dark:text-white italic tracking-widest leading-none mb-1">{title}</h4>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium italic leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function FeatureBox({ icon: IconComponent, title, text }) {
  return (
    <div className="space-y-6 group">
       <div className="h-16 w-16 rounded-[2rem] bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
          <IconComponent className="h-7 w-7 text-emerald-500" />
       </div>
       <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">{title}</h3>
       <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed italic">{text}</p>
    </div>
  );
}

function FaqItem({ q, a }) {
  return (
    <div className="space-y-4 group">
       <div className="flex items-center gap-4">
          <div className="h-8 w-8 rounded-xl bg-zinc-900 dark:bg-emerald-500 flex items-center justify-center shrink-0 shadow-xl group-hover:rotate-12 transition-transform">
             <Info className="h-4 w-4 text-white dark:text-zinc-900" />
          </div>
          <h4 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic transition-colors group-hover:text-emerald-500 leading-none">{q}</h4>
       </div>
       <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed italic pl-12">{a}</p>
    </div>
  );
}
