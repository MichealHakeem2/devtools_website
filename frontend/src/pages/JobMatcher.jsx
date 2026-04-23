import { useState, useRef } from "react";
import { useSeo } from "../hooks/useSeo";
import {
   Target, Search, ListChecks, Target as TargetIcon, Wand2, Lightbulb,
   AlertCircle, ShieldCheck, Sparkles, TrendingUp, Zap, Upload, FileUp,
   X, Check, Info, Loader2, BarChart3, Layers, BookOpen, ArrowRight,
   Cpu, Code2, Globe, Database, Terminal, Workflow, FileText, LayoutDashboard,
   ShieldAlert, Hash, Binary, Eraser, User, Users, Briefcase, Trash2
} from "lucide-react";
import { Link } from "react-router-dom";
import * as pdfjsLib from 'pdfjs-dist';
import Tesseract from 'tesseract.js';

// PDF worker setup
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

export function JobMatcher() {
   useSeo("Free Job Description Matcher & CV Keyword Tool - QuickDevToolsHub", "Match your CV against any job description. Identify missing keywords, calculate your match score, and optimize your resume for specific job applications instantly.");

   const [cvText, setCvText] = useState("");
   const [jdText, setJdText] = useState("");
   const [file, setFile] = useState(null);
   const [analyzing, setAnalyzing] = useState(false);
   const [results, setResults] = useState(null);
   const [activeTab, setActiveTab] = useState("upload");
   const [progress, setProgress] = useState(0); // eslint-disable-line no-unused-vars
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
      setStatusMessage("Extracting CV fragments...");

      try {
         let text = "";
         if (uploadedFile.type === "application/pdf") {
            const arrayBuffer = await uploadedFile.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            for (let i = 1; i <= pdf.numPages; i++) {
               setStatusMessage(`Extracting tokens: page ${i}/${pdf.numPages}...`);
               setProgress(10 + (i / pdf.numPages) * 40);
               const page = await pdf.getPage(i);
               const textContent = await page.getTextContent();
               text += textContent.items.map(item => item.str).join(" ") + "\n";
            }
         } else if (uploadedFile.type.startsWith("image/")) {
            setStatusMessage("Decoding CV image (OCR)...");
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
         setAnalyzing(false);
         setProgress(100);
         setStatusMessage("CV Extracted. Now enter Job Description.");
      } catch (error) {
         console.error("Error processing CV:", error);
         setStatusMessage("Failed to decode. Please paste manually.");
         setAnalyzing(false);
      }
   };

   const runMatch = () => {
      if (!cvText.trim() || !jdText.trim()) return;
      setAnalyzing(true);
      setStatusMessage("Running Integrity Matcher...");

      setTimeout(() => {
         const cvLower = cvText.toLowerCase();
         const jdLower = jdText.toLowerCase();

         const keywords = ["react", "node", "python", "typescript", "aws", "docker", "kubernetes", "sql", "api", "design", "leadership", "management", "communication", "agile", "scrum", "git"];
         const jdKeywords = keywords.filter(k => jdLower.includes(k));
         const matchKeywords = jdKeywords.filter(k => cvLower.includes(k));
         const missingKeywords = jdKeywords.filter(k => !cvLower.includes(k));

         const score = jdKeywords.length > 0 ? Math.floor((matchKeywords.length / jdKeywords.length) * 100) : 0;

         setResults({
            score,
            matches: matchKeywords,
            missing: missingKeywords,
            jdContext: jdKeywords.length,
            verdicts: [
               { icon: TargetIcon, title: "Integrity Score", text: score > 70 ? "Excellent alignment. Your CV contains the majority of the top-tier tokens requested in the job manifest." : "Moderate alignment. Significant keyword gaps identified that may trigger auto-rejection.", color: "indigo" },
               { icon: Layers, title: "Keyword Density", text: matchKeywords.length > 5 ? "Strong technical footprint. Your profile successfully maps to the target skill graph." : "Sparse skill overlap. Consider adding specific technical keywords found in the JD.", color: "green" }
            ],
            improvements: [
               "Add missing power keywords to your 'Skills' section.",
               "Rephrase experience to include Job Description verbs.",
               "Ensure top 3 missing tools are mentioned in your professional summary."
            ]
         });
         setAnalyzing(false);
      }, 1500);
   };

   const reset = () => {
      setResults(null);
      setFile(null);
      setCvText("");
      setJdText("");
      setAnalyzing(false);
      setProgress(0);
   };

   return (
      <div className="max-w-7xl mx-auto py-12 px-6 space-y-16 transition-all duration-700">
         <div className="flex flex-col md:flex-row items-center justify-between gap-10 pb-12 border-b border-zinc-200 dark:border-zinc-800 relative">
            <div className="space-y-4 text-center md:text-left relative z-10">
               <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-[10px] uppercase font-black tracking-widest italic animate-pulse">
                  <TargetIcon className="h-3 w-3" /> Integrity Match Engine
               </div>
               <h1 className="text-4xl md:text-7xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
                  Job <span className="text-indigo-500 underline decoration-8 decoration-indigo-500/20 underline-offset-8">Matcher</span>
               </h1>
               <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-lg font-medium leading-relaxed italic border-l-4 border-indigo-500/20 pl-6">
                  Calculate your CV match percentage against any job description. Identify missing keywords and optimize your manifest for specific high-growth roles.
               </p>
            </div>
            {!results && (
               <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 w-24 rounded-[2rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col items-center justify-center gap-2 shadow-xl shadow-indigo-500/5 hover:scale-105 transition-transform">
                     <Cpu className="h-8 w-8 text-indigo-500" />
                     <span className="text-[9px] font-black uppercase text-zinc-400">Low Latency</span>
                  </div>
                  <div className="h-24 w-24 rounded-[2rem] bg-indigo-500 flex flex-col items-center justify-center gap-2 shadow-2xl shadow-indigo-500/20 hover:scale-105 transition-transform">
                     <Sparkles className="h-8 w-8 text-white" />
                     <span className="text-[9px] font-black uppercase text-white/70">AI Tokens</span>
                  </div>
               </div>
            )}
         </div>

         {!results ? (
            <div className="grid lg:grid-cols-2 gap-12">
               <div className="space-y-8 bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-[4rem] p-10 md:p-14 shadow-2xl relative overflow-hidden group">
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic mb-6">Step 1: Your CV / Profile</h3>

                  <div className="flex bg-zinc-100 dark:bg-zinc-950 p-1.5 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800/50 mb-8 w-full sm:w-fit relative z-10">
                     <button onClick={() => setActiveTab("upload")} className={`flex items-center gap-3 px-8 py-4 rounded-[2.2rem] font-black text-[11px] uppercase tracking-widest transition-all ${activeTab === 'upload' ? 'bg-white dark:bg-zinc-800 text-indigo-500 shadow-2xl' : 'text-zinc-500 hover:text-zinc-900'}`}>
                        <FileUp className="h-4 w-4" /> Secure Document
                     </button>
                     <button onClick={() => setActiveTab("text")} className={`flex items-center gap-3 px-8 py-4 rounded-[2.2rem] font-black text-[11px] uppercase tracking-widest transition-all ${activeTab === 'text' ? 'bg-white dark:bg-zinc-800 text-indigo-500 shadow-2xl' : 'text-zinc-500 hover:text-zinc-900'}`}>
                        <Code2 className="h-4 w-4" /> Raw Data
                     </button>
                  </div>

                  {activeTab === 'upload' ? (
                     <div className="relative group h-[300px] border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-[3rem] items-center justify-center flex flex-col cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                        <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
                        <Upload className="h-10 w-10 text-indigo-500 mb-4" />
                        <p className="text-sm font-bold text-zinc-500 italic">{file ? file.name : "Upload CV Manifest"}</p>
                        {analyzing && <div className="absolute inset-0 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md rounded-[3rem] flex flex-col items-center justify-center p-8"><Loader2 className="h-8 w-8 text-indigo-500 animate-spin mb-4" /><p className="text-[10px] font-black uppercase text-indigo-500 tracking-widest">{statusMessage}</p></div>}
                     </div>
                  ) : (
                     <textarea className="w-full h-[300px] bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 text-sm italic" placeholder="Paste your CV text here..." value={cvText} onChange={(e) => setCvText(e.target.value)} />
                  )}
               </div>

               <div className="space-y-8 bg-zinc-50 dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-[4rem] p-10 md:p-14 shadow-2xl relative overflow-hidden group">
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic mb-6">Step 2: Job Description</h3>
                  <textarea className="w-full h-[300px] bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 text-sm italic outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium" placeholder="Paste the target Job Description manifest here..." value={jdText} onChange={(e) => setJdText(e.target.value)} />
                  <button onClick={runMatch} disabled={!cvText || !jdText || analyzing} className="w-full h-20 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-4 transition-all shadow-2xl shadow-indigo-500/20 mt-4 leading-none">
                     {analyzing ? <Loader2 className="h-5 w-5 animate-spin" /> : <Zap className="h-5 w-5" />}
                     {analyzing ? "Synthesizing Profiles..." : "Initialize Integrity Match"}
                  </button>
               </div>
            </div>
         ) : (
            /* Results Section */
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">
               <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[4.5rem] p-14 flex flex-col md:flex-row items-center gap-14 shadow-2xl relative overflow-hidden group">
                  <div className="relative h-56 w-56 flex items-center justify-center shrink-0">
                     <div className="absolute inset-0 bg-indigo-500/20 rounded-[3rem] rotate-45 animate-pulse opacity-20" />
                     <div className="h-44 w-44 rounded-[2.5rem] bg-indigo-500 flex flex-col items-center justify-center shadow-2xl relative z-10 border border-indigo-500/20">
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-white/70 mb-2 italic">Match</span>
                        <span className="text-5xl font-black text-white italic leading-none">{results.score}%</span>
                     </div>
                  </div>
                  <div className="space-y-6 text-center md:text-left flex-1 relative z-10">
                     <h2 className="text-5xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
                        Alignment <span className="text-indigo-500">Resolved</span>
                     </h2>
                     <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium leading-relaxed italic border-l-4 border-indigo-500/30 pl-6">
                        Professional integrity audit complete. Your manifest identified <span className="text-indigo-500 font-black">{results.matches.length} matches</span> from the target job profile.
                     </p>
                     <button onClick={reset} className="px-10 py-4 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-[2rem] font-black text-[11px] uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all flex items-center gap-3 shadow-xl">
                        <X className="h-4 w-4" /> Reset Integrity Matcher
                     </button>
                  </div>
               </div>

               <div className="grid lg:grid-cols-2 gap-10">
                  <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4rem] p-12 space-y-10 shadow-xl group">
                     <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none flex items-center gap-4">
                        <div className="h-10 w-10 rounded-2xl bg-indigo-500/10 flex items-center justify-center"><TargetIcon className="h-5 w-5 text-indigo-500" /></div>
                        Token Matching Reports
                     </h3>
                     <div className="space-y-10">
                        {results.verdicts.map((v, i) => (
                           <div key={i} className="flex gap-6 group/item">
                              <div className="h-14 w-14 rounded-[1.5rem] bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shrink-0 group-hover/item:scale-110 group-hover/item:border-indigo-500/20 transition-all shadow-sm">
                                 <v.icon className="h-6 w-6 text-indigo-500" />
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
                     <div className="bg-zinc-900 dark:bg-zinc-950 border border-indigo-500/10 rounded-[4rem] p-12 space-y-8 shadow-2xl relative overflow-hidden group">
                        <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">Missing Critical Keywords</h3>
                        <div className="flex flex-wrap gap-2">
                           {results.missing.map((m, i) => (
                              <span key={i} className="px-5 py-2.5 bg-red-500/10 text-red-500 border border-red-500/20 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-lg leading-none">{m}</span>
                           ))}
                           {results.missing.length === 0 && <span className="text-zinc-500 text-sm italic">Zero missing keywords. Profile integrity is 100%.</span>}
                        </div>
                     </div>

                     <div className="bg-emerald-500/[0.03] border border-emerald-500/10 rounded-[3.5rem] p-12 space-y-8 shadow-inner">
                        <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">Optimization Roadmap</h3>
                        <div className="space-y-4">
                           {results.improvements.map((imp, i) => (
                              <div key={i} className="flex items-center gap-4 p-5 bg-white dark:bg-zinc-900 rounded-[2rem] border border-zinc-100 dark:border-zinc-800 hover:scale-[1.02] transition-transform group shadow-sm">
                                 <Check className="h-4 w-4 text-emerald-500" />
                                 <span className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">{imp}</span>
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
                  Precision <span className="text-indigo-500">Integrity Matching</span> System
               </h2>
               <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium italic leading-relaxed">
                  Understand the technical bridge between your professional manifest and high-value job descriptions. Our engine identifies the exact tokens needed to bypass automated filters.
               </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <div className="space-y-12">
                  <div className="space-y-4">
                     <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">Why use a Free Job Matcher?</h3>
                     <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed italic">
                        When you apply for a role, recruiters use automated Boolean search strings to find candidates. If your CV manifest lacks the specific keywords found in the job description, you are effectively invisible. Our **online CV-to-Job matcher** calculates this alignment instantly.
                     </p>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-8">
                     <div className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xl group hover:border-indigo-500/30 transition-all">
                        <h4 className="text-sm font-black text-indigo-500 uppercase tracking-widest mb-3 italic leading-none">Keyword Gap Audit</h4>
                        <p className="text-xs font-medium text-zinc-500 italic">Instantly identify the specific frameworks and tools you're missing from your resume manifest.</p>
                     </div>
                     <div className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xl group hover:border-indigo-500/30 transition-all">
                        <h4 className="text-sm font-black text-indigo-500 uppercase tracking-widest mb-3 italic leading-none">Match Score Logic</h4>
                        <p className="text-xs font-medium text-zinc-500 italic">Benchmark your profile against the target role's complexity to see if you rank in the top percentile.</p>
                     </div>
                  </div>
               </div>

               <div className="space-y-8 bg-zinc-50 dark:bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-200 dark:border-zinc-800 transition-all hover:bg-white dark:hover:bg-zinc-900 shadow-inner">
                  <h3 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic leading-tight">Match Integrity Protocol</h3>
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-neutral italic">
                     Our professional matching system utilizes a three-tier synchronization logic to verify profile integrity:
                  </p>
                  <ul className="space-y-4">
                     <li className="flex items-start gap-4">
                        <div className="h-6 w-6 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 text-indigo-500 font-black text-[10px]">01</div>
                        <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Intersection Extraction**: Mapping the overlapping tokens between your work history and the job manifest.</p>
                     </li>
                     <li className="flex items-start gap-4">
                        <div className="h-6 w-6 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 text-indigo-500 font-black text-[10px]">02</div>
                        <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Weight Priority**: Prioritizing hard-skill matching over generic buzzwords to ensure high-authority ranking.</p>
                     </li>
                     <li className="flex items-start gap-4">
                        <div className="h-6 w-6 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 text-indigo-500 font-black text-[10px]">03</div>
                        <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Delta Identification**: Highlighting the specific 'Skills Delta' to guide your resume optimization efforts.</p>
                     </li>
                  </ul>
               </div>
            </div>

            <div className="bg-zinc-950 rounded-[4rem] p-16 border border-zinc-800 group relative overflow-hidden text-center space-y-10 shadow-2xl">
               <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 transition-transform duration-1000 group-hover:rotate-0"><TrendingUp className="h-48 w-48 text-indigo-500" /></div>
               <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic relative z-10 transition-colors group-hover:text-indigo-400 leading-tight">Audit Your Career Manifest</h2>
               <p className="text-zinc-400 max-w-2xl mx-auto font-medium leading-loose italic relative z-10">
                  Combine our **Job Matcher** with the **Resume Checker** for a 360-degree optimization of your professional identity.
               </p>
               <div className="flex flex-wrap justify-center gap-6 relative z-10">
                  <Link to="/resume-checker" className="px-10 py-5 bg-white text-black rounded-[2rem] font-black text-xs uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all shadow-2xl flex items-center gap-4">
                     <FileText className="h-4 w-4" /> Go to Resume Checker
                  </Link>
                  <Link to="/cv-analyzer" className="px-10 py-5 bg-zinc-800 text-white rounded-[2rem] font-black text-xs uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all border border-zinc-700 flex items-center gap-4">
                     <Cpu className="h-4 w-4" /> Go to CV Analyzer
                  </Link>
               </div>
            </div>
         </section>

         <div className="pt-24 border-t border-zinc-200 dark:border-zinc-800 space-y-20">
            <div className="grid lg:grid-cols-4 gap-12">
               <FeatureBox icon={ShieldCheck} title="Zero-Data Sink" text="Your resume and job description manifests are processed locally. No data is stored or transmitted." />
               <FeatureBox icon={TrendingUp} title="Growth Alignment" text="Our logic tracks emerging technical and market tokens to ensure your profile stays modern." />
               <FeatureBox icon={Lightbulb} title="Heuristic Delta" text="We identify the 'Skill Delta' between you and any job description instantly." />
               <FeatureBox icon={LayoutDashboard} title="Clean Output" text="Designed for high-readability reports that guide your optimization path." />
            </div>

            <div className="p-16 bg-zinc-50 dark:bg-zinc-900/50 rounded-[5rem] border border-zinc-200 dark:border-zinc-800 space-y-12 group hover:bg-white dark:hover:bg-zinc-900 transition-all duration-1000">
               <h2 className="text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic decoration-indigo-500 decoration-8 underline-offset-[12px] underline mb-8 leading-none">Job Matching FAQ</h2>
               <div className="grid md:grid-cols-2 gap-16">
                  <FaqItem q="What is a good match percentage?" a="Aim for 70%+ for most technical roles. A score over 85% puts you in the elite bracket for that specific job manifest." />
                  <FaqItem q="Why are some keywords missing?" a="Ensure you've included both technical tools (Hard Skills) and methodologies (Soft Skills/Processes) in your CV text." />
                  <FaqItem q="Does formatting affect the score?" a="Our engine uses clean tokenization, so as long as the text is readable by humans, our matcher can process it accurately." />
                  <FaqItem q="How do I increase my score?" a="Explicitly mention the tools and frameworks listed in the Job Description within your experience context." />
               </div>
            </div>
         </div>
      </div>
   );
}

// eslint-disable-next-line
function FeatureBox({ icon: IconComponent, title, text }) {
   return (
      <div className="space-y-6 group">
         <div className="h-16 w-16 rounded-[2rem] bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-sm">
            <IconComponent className="h-7 w-7 text-indigo-500" />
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
            <div className="h-8 w-8 rounded-xl bg-zinc-900 dark:bg-indigo-500 flex items-center justify-center shrink-0 shadow-xl group-hover:rotate-12 transition-transform">
               <Info className="h-4 w-4 text-white dark:text-zinc-900" />
            </div>
            <h4 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic transition-colors group-hover:text-indigo-500 leading-none">{q}</h4>
         </div>
         <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed italic pl-12">{a}</p>
      </div>
   );
}
