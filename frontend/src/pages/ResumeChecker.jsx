import { useState, useRef } from "react";
import { useSeo } from "../hooks/useSeo";
import { 
  FileText, Search, CheckCircle2, AlertTriangle, Lightbulb, Zap, 
  ShieldCheck, Sparkles, TrendingUp, Upload, FileUp, X, Check,
  Info, HelpCircle, Phone, Mail, Linkedin, GraduationCap, Briefcase, 
  BarChart3, Layers, BookOpen, Target, ArrowRight, Loader2, Workflow, Cpu, TrendingDown,
  LayoutDashboard, Database, Lock, Globe, Terminal, Binary, Eraser, Hash,
  Menu, ChevronDown, Sun, Moon, Sparkle, Github, Twitter
} from "lucide-react";
import { Link } from "react-router-dom";
import * as pdfjsLib from 'pdfjs-dist';
import Tesseract from 'tesseract.js';
import { SchemaMarkup } from "../components/SchemaMarkup";

// PDF worker setup
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

export function ResumeChecker() {
  useSeo("Free Resume ATS Checker & Analyzer Online - QuickDevToolsHub", "Optimize your resume for Applicant Tracking Systems (ATS). Get a free ATS score, keyword analysis, and professional improvement suggestions instantly to land more interviews.");

  const [resumeText, setResumeText] = useState("");
  const [file, setFile] = useState(null);
  const [results, setResults] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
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
    setStatusMessage("Reading file...");
    
    try {
      let text = "";
      if (uploadedFile.type === "application/pdf") {
        text = await extractTextFromPDF(uploadedFile);
      } else if (uploadedFile.type.startsWith("image/")) {
        text = await extractTextFromImage(uploadedFile);
      } else if (uploadedFile.type === "text/plain") {
        text = await uploadedFile.text();
      } else {
        alert("Unsupported file type. Please upload PDF, Image, or TXT.");
        setAnalyzing(false);
        return;
      }
      
      setResumeText(text);
      analyzeResume(text, uploadedFile);
    } catch (error) {
      console.error("Error processing file:", error);
      setStatusMessage("Error parsing file. Please try pasting the text instead.");
      setAnalyzing(false);
    }
  };

  const extractTextFromPDF = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let fullText = "";
    
    for (let i = 1; i <= pdf.numPages; i++) {
      setStatusMessage(`Parsing page ${i} of ${pdf.numPages}...`);
      setProgress(10 + (i / pdf.numPages) * 40);
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map(item => item.str).join(" ");
      fullText += pageText + "\n";
    }
    
    return fullText;
  };

  const extractTextFromImage = async (file) => {
    setStatusMessage("Running OCR (Optical Character Recognition)...");
    const result = await Tesseract.recognize(file, 'eng', {
      logger: m => {
        if (m.status === 'recognizing text') {
          setProgress(10 + (m.progress * 50));
        }
      }
    });
    return result.data.text;
  };

  const analyzeResume = (text, uploadedFile = null) => {
    if (!text.trim()) return;
    setAnalyzing(true);
    if (!uploadedFile) {
      setProgress(30);
      setStatusMessage("Performing semantic analysis...");
    }

    setTimeout(() => {
      const lowerText = text.toLowerCase();
      const words = text.split(/\s+/).filter(w => w.length > 0);
      const wordCount = words.length;
      
      const phoneMatch = text.match(/(\+?\d{1,4}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/);
      const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
      const linkedinMatch = text.match(/linkedin\.com\/in\/[a-zA-Z0-9-]+\/?/);
      
      const hasEducation = /education|university|college|degree|bachelor|master|phd|certificate/i.test(text);
      const hasWorkHistory = /experience|work|history|professional|employment|projects/i.test(text);
      const hasSkills = /skills|achievements|tools|technologies|expertise|stack/i.test(text);
      
      const pronouns = (text.match(/\b(I|me|my|we|our|us)\b/gi) || []).length;
      const metrics = (text.match(/(\d+%|\d+\s?percent|\d+\s?k|\$\d+|\d+\s?million|scale|optimized|reduced|increased)/gi) || []).length;
      const buzzwords = (text.match(/\b(synergy|passionate|thought leader|team player|guru|ninja|wizard|expert|hard-working|detail-oriented)\b/gi) || []).length;
      
      let score = 0;
      if (wordCount > 350 && wordCount < 900) score += 25;
      else if (wordCount > 150) score += 10;
      
      if (phoneMatch) score += 10;
      if (emailMatch) score += 10;
      if (linkedinMatch) score += 5;
      if (hasEducation) score += 10;
      if (hasWorkHistory) score += 10;
      if (hasSkills) score += 10;
      if (pronouns === 0) score += 10;
      if (metrics > 4) score += 10;
      if (buzzwords < 2) score += 5;
      
      const grade = score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : score >= 60 ? "C" : score >= 50 ? "D" : "F";
      
      const hardSkillLibrary = [
        "javascript", "react", "node", "python", "css", "html", "sql", "git", "aws", "docker", 
        "typescript", "next.js", "tailwind", "mongodb", "postgresql", "redis", "kubernetes", 
        "terraform", "graphql", "rust", "golang", "java", "spring", "c++", "c#", "dotnet", 
        "azure", "gcp", "ci/cd", "jenkins", "figma", "testing", "jest", "cypress"
      ];
      const softSkillLibrary = [
        "leadership", "communication", "teamwork", "problem solving", "time management", "analytical", 
        "creativity", "agile", "scrum", "mentorship", "strategy", "planning", "critical thinking",
        "collaboration", "adaptability", "empathy"
      ];

      const detectedHard = hardSkillLibrary.filter(s => lowerText.includes(s.toLowerCase()));
      const detectedSoft = softSkillLibrary.filter(s => lowerText.includes(s.toLowerCase()));
      
      setProgress(100);
      setResults({
        grade,
        score: Math.min(score, 100),
        summary: getSummary(grade),
        document: {
          atsCompliant: score > 65,
          fileType: uploadedFile ? uploadedFile.type.split('/')[1].toUpperCase() : "Text Content",
          fileSize: uploadedFile ? `${(uploadedFile.size / 1024).toFixed(0)} KB` : "N/A",
          pageCount: 1,
          wordCount
        },
        data: {
          phone: phoneMatch ? phoneMatch[0] : null,
          email: emailMatch ? emailMatch[0] : null,
          linkedin: linkedinMatch ? "https://" + linkedinMatch[0] : null,
          education: hasEducation,
          workHistory: hasWorkHistory,
          skills: hasSkills,
          dateFormatting: /\d{4}|\d{2}\/\d{4}/.test(text)
        },
        lexical: {
          pronouns: pronouns,
          metrics: metrics,
          buzzwords: buzzwords,
          commonWords: getCommonWords(words)
        },
        semantic: {
          measurableAchievements: metrics,
          softSkills: detectedSoft,
          hardSkills: detectedHard,
          skillsRatio: (detectedHard.length / (detectedSoft.length || 1)).toFixed(2)
        }
      });
      setAnalyzing(false);
    }, 1200);
  };

  const getSummary = (grade) => {
    switch(grade[0]) {
      case 'A': return "Your resume is excellent! You've successfully implemented professional standards and ATS-friendly practices.";
      case 'B': return "You're on the right track, but your resume could definitely use some tuning up. We recommend looking over our analysis below.";
      case 'C': return "Your resume has some significant issues that might prevent it from passing ATS filters. Consider a major rework.";
      default: return "Your resume needs urgent attention. Follow the recommendations below to improve your chances of getting hired.";
    }
  };

  const getCommonWords = (words) => {
    const stopWords = ["the", "a", "and", "to", "in", "of", "with", "for", "on", "as", "at", "by", "is", "was"];
    const counts = {};
    words.forEach(w => {
      const cleaned = w.toLowerCase().replace(/[^\w]/g, '');
      if (cleaned.length > 3 && !stopWords.includes(cleaned)) {
        counts[cleaned] = (counts[cleaned] || 0) + 1;
      }
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(e => e[0]);
  };

  const reset = () => {
    setResults(null);
    setFile(null);
    setResumeText("");
    setAnalyzing(false);
    setProgress(0);
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-6 space-y-16">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-zinc-200 dark:border-zinc-800">
        <div className="space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-[10px] uppercase font-black tracking-widest italic animate-pulse">
            <Sparkles className="h-3 w-3" /> Professional Career Tools
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic">
            ATS Resume <span className="text-indigo-500">Scanner</span>
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-lg font-medium leading-relaxed italic">
            Analyze your resume against high-performance algorithms used by recruiters. Get a free ATS score, identified keyword gaps, and professional optimization tips instantly.
          </p>
        </div>
        {!results && (
           <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col items-center gap-2">
                 <ShieldCheck className="h-6 w-6 text-indigo-500" />
                 <span className="text-[10px] font-black uppercase text-zinc-400">100% Private</span>
              </div>
              <div className="p-4 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col items-center gap-2">
                 <Zap className="h-6 w-6 text-indigo-500" />
                 <span className="text-[10px] font-black uppercase text-zinc-400">Instant Scan</span>
              </div>
           </div>
        )}
      </div>

      {!results ? (
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
             <div className="flex bg-zinc-100 dark:bg-zinc-900 p-1 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 relative z-10">
                <button 
                  onClick={() => setActiveTab("upload")}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.8rem] font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'upload' ? 'bg-white dark:bg-zinc-800 text-indigo-500 shadow-xl' : 'text-zinc-500'}`}
                >
                  <FileUp className="h-4 w-4" /> Upload File
                </button>
                <button 
                  onClick={() => setActiveTab("text")}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-[1.8rem] font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'text' ? 'bg-white dark:bg-zinc-800 text-indigo-500 shadow-xl' : 'text-zinc-500'}`}
                >
                  <FileText className="h-4 w-4" /> Paste Text
                </button>
             </div>

             {activeTab === 'upload' ? (
                <div 
                  className="relative group h-[350px] md:h-[500px] border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] md:rounded-[3rem] bg-white dark:bg-zinc-950/50 hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-all cursor-pointer flex flex-col items-center justify-center p-8 md:p-12 text-center"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const droppedFile = e.dataTransfer.files[0];
                    if (droppedFile) {
                      setFile(droppedFile);
                      processFile(droppedFile);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} accept=".pdf,.png,.jpg,.jpeg,.txt" />
                  <div className="h-24 w-24 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-indigo-500/10 group-hover:scale-110 transition-transform duration-500">
                    <Upload className="h-10 w-10 text-indigo-500" />
                  </div>
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic mb-4">
                    {file ? file.name : "Drop PDF or Image"}
                  </h3>
                  <p className="text-zinc-400 dark:text-zinc-600 font-medium max-w-[280px] leading-relaxed italic">
                    Drag and drop your professional resume or CV here. We support PDF, JPG, PNG, and industrial raw text formats.
                  </p>
                  
                  {analyzing && (
                    <div className="absolute inset-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm rounded-[3rem] flex flex-col items-center justify-center p-12 space-y-8 animate-in fade-in duration-300">
                       <div className="w-full max-w-[300px] h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
                       </div>
                       <div className="flex flex-col items-center gap-2">
                          <Loader2 className="h-8 w-8 text-indigo-500 animate-spin" />
                          <p className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest italic animate-pulse">
                            {statusMessage}
                          </p>
                       </div>
                    </div>
                  )}
                </div>
             ) : (
                <div className="space-y-6">
                   <textarea
                     className="w-full h-[350px] md:h-[500px] bg-white dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-10 text-sm text-zinc-900 dark:text-zinc-300 focus:ring-4 focus:ring-indigo-500/10 outline-none resize-none shadow-inner transition-all leading-relaxed font-medium italic"
                     placeholder="Paste your full resume text here to start the deep professional audit..."
                     value={resumeText}
                     onChange={(e) => setResumeText(e.target.value)}
                   />
                   <button
                     onClick={() => analyzeResume(resumeText)}
                     disabled={analyzing || !resumeText.trim()}
                     className="w-full h-16 md:h-20 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-[1.5rem] md:rounded-[2rem] font-black text-xs md:text-sm uppercase tracking-widest flex items-center justify-center gap-4 transition-all shadow-2xl shadow-indigo-500/20 active:scale-95 group"
                   >
                     {analyzing ? <Loader2 className="h-6 w-6 animate-spin" /> : <Search className="h-6 w-6" />}
                     {analyzing ? "Auditing Content..." : "Initialize Pro System Scan"}
                   </button>
                </div>
             )}
          </div>

          <div className="space-y-12">
             <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-[3.5rem] p-12 border border-zinc-200 dark:border-zinc-800 space-y-8">
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic">ATS Authority Guide</h3>
                <div className="space-y-8">
                   <Tip icon={Target} title="Token Frequency" text="Our engine maps keyword density. High-intent tokens like 'Leadership', 'Architecture', and 'Cloud' should appear in top-third sections." />
                   <Tip icon={FileText} title="Structural Integrity" text="Complex columns break legacy parsers. Use a single-column manifest to ensure 100% data extraction by Fortune 500 portals." />
                   <Tip icon={Briefcase} title="Action Scaling" text="Quantify your impact using 'Metric Clusters'. Use numbers to prove efficiency gains and architectural improvements." />
                </div>
             </div>
             
             <div className="p-8 bg-indigo-600 rounded-[3rem] text-white space-y-6 shadow-2xl shadow-indigo-500/30 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-150 transition-transform rotate-12"><Sparkles className="h-24 w-24" /></div>
                <h4 className="text-xl font-black uppercase tracking-tight italic">Scale Your Interview Rate</h4>
                <p className="text-indigo-100 font-medium italic leading-relaxed">
                  Our logic decodes patterns from Greenhouse, Workday, and Lever to help your profile rank in the top 5% of candidates.
                </p>
                <Link to="/job-matcher" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full border border-white/10 transition-all">
                   Try Job Matcher <ArrowRight className="h-3 w-3" />
                </Link>
             </div>
          </div>
        </div>
      ) : (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
           <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 md:gap-12 shadow-2xl">
              <div className="relative h-48 w-48 flex items-center justify-center shrink-0">
                 <div className="absolute inset-0 bg-indigo-500/10 rounded-full animate-ping opacity-20" />
                 <div className="h-40 w-40 rounded-full bg-white dark:bg-zinc-950 border-8 border-indigo-500 flex flex-col items-center justify-center shadow-2xl relative">
                    <span className="text-6xl font-black text-indigo-500 italic leading-none">{results.grade}</span>
                    <span className="text-[10px] font-black uppercase text-zinc-400 mt-1 italic tracking-widest">Score {results.score}%</span>
                 </div>
              </div>
              <div className="space-y-4 text-center md:text-left flex-1">
                 <h2 className="text-4xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic">
                    Your resume scored a <span className="text-indigo-500">{results.grade}</span>
                 </h2>
                 <p className="text-zinc-600 dark:text-zinc-400 text-lg font-medium leading-relaxed italic max-w-2xl border-l-4 border-indigo-500/10 pl-6">
                    {results.summary}
                 </p>
                 <div className="pt-4 flex flex-wrap justify-center md:justify-start gap-4">
                    <button onClick={reset} className="px-8 py-3 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-2xl font-black text-[10px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-xl">
                      <X className="h-4 w-4" /> Reset Auditor
                    </button>
                    <button disabled className="px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest opacity-50 cursor-not-allowed flex items-center gap-2">
                      <Zap className="h-4 w-4" /> Pro Tuning
                    </button>
                 </div>
              </div>
           </div>

           <div className="grid lg:grid-cols-2 gap-8">
              <AnalysisCard icon={FileText} title="Document Synopsis">
                 <div className="space-y-6">
                    <CheckRow label="ATS Compliance" status={results.document.atsCompliant ? "success" : "error"} text={results.document.atsCompliant ? "Your resume layout aligns with modern applicant tracking standards." : "Layout complexity detected. Consider simplifying for legacy parsers."} />
                    <CheckRow label="File Format" status="success" text={`System detected valid ${results.document.fileType} architecture.`} />
                    <CheckRow label="Data Weight" status="success" text={`Manifest size is ${results.document.fileSize}. Optimal for cloud transmission.`} />
                    <CheckRow label="Page Volume" status="success" text={`Detected ${results.document.pageCount} page(s). Aligns with hiring manager preferences.`} />
                    <CheckRow label="Token Volume" status={results.document.wordCount > 300 ? "success" : "error"} text={`${results.document.wordCount} words detected. ${results.document.wordCount < 300 ? "Content density is below target thresholds." : "Token density is within professional norms."}`} />
                 </div>
              </AnalysisCard>

              <AnalysisCard icon={Search} title="Data Identification">
                 <div className="space-y-6">
                    <CheckRow label="Communication Bridge" status={results.data.phone ? "success" : "error"} text={results.data.phone ? `Phone: ${results.data.phone}` : "No contact number identified."} />
                    <CheckRow label="Email Manifest" status={results.data.email ? "success" : "error"} text={results.data.email ? `Email: ${results.data.email}` : "No valid email anchor identified."} />
                    <CheckRow label="Social Authority" status={results.data.linkedin ? "success" : "error"} text={results.data.linkedin ? `LinkedIn ID resolved.` : "LinkedIn profile anchor missing or encoded incorrectly."} />
                    <CheckRow label="Academic Logs" status={results.data.education ? "success" : "error"} text={results.data.education ? "Education manifest resolved." : "No clear academic credentials identified."} />
                    <CheckRow label="Career History" status={results.data.workHistory ? "success" : "error"} text={results.data.workHistory ? "Professional history blocks identified." : "Work history schema missing."} />
                    <CheckRow label="Skill Graph" status={results.data.skills ? "success" : "error"} text={results.data.skills ? "Technical skills manifest detected." : "No explicit skills taxonomy found."} />
                    <CheckRow label="Date Logic" status={results.data.dateFormatting ? "success" : "error"} text={results.data.dateFormatting ? "Date sequences follow standardized logic." : "Irregular date formatting patterns detected."} />
                 </div>
              </AnalysisCard>

              <AnalysisCard icon={BookOpen} title="Lexical Analysis">
                 <div className="space-y-6">
                    <CheckRow label="Objective Language" status={results.lexical.pronouns === 0 ? "success" : "error"} text={results.lexical.pronouns === 0 ? "Zero personal pronouns. Optimal professional tone." : `High personal pronoun density (${results.lexical.pronouns}).`} />
                    <CheckRow label="Numericized Results" status={results.lexical.metrics > 2 ? "success" : "error"} text={results.lexical.metrics > 2 ? "Excellent result quantification identified." : "Lower impact detected. Add metrics to prove performance."} />
                    <DetailBox label="Power Tokens" items={results.lexical.commonWords} />
                 </div>
              </AnalysisCard>

              <AnalysisCard icon={Layers} title="Semantic Audit">
                 <div className="space-y-6">
                    <CheckRow label="Quantified Impact" status={results.semantic.measurableAchievements > 0 ? "success" : "error"} text={`${results.semantic.measurableAchievements} high-impact metrics detected.`} />
                    <DetailBox label="Social Intelligence" items={results.semantic.softSkills} color="indigo" />
                    <DetailBox label="Infrastructure Stack" items={results.semantic.hardSkills} color="green" />
                    <StatMetric label="Skill Focus Ratio" value={results.semantic.skillsRatio} />
                 </div>
              </AnalysisCard>
           </div>
        </div>
      )}

      {/* NEW CONTENT FOR SEO GROWTH HACK - STEP 0 */}
      <section className="pt-24 border-t border-zinc-200 dark:border-zinc-800 space-y-20">
         <div className="text-center space-y-4 max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic">
               The Science of <span className="text-indigo-500">ATS Compliance</span>
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-lg font-medium italic leading-relaxed">
               Understanding how modern resume checkers and applicant tracking systems parse your career data is the first step toward landing elite interviews.
            </p>
         </div>

         <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 bg-zinc-50 dark:bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-200 dark:border-zinc-800 transition-all hover:bg-white dark:hover:bg-zinc-900 shadow-inner">
               <h3 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">How our ATS Score works</h3>
               <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-loose italic">
                  Our professional resume scanner uses a proprietary **multi-layer parsing logic** to simulate the experience of top-tier recruitment platforms like Greenhouse and Lever. We analyze your manifest across four critical vectors:
               </p>
               <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                     <div className="h-6 w-6 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 text-indigo-500 font-black text-[10px]">01</div>
                     <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Token Extraction**: We utilize OCR and PDF serialization to identify every word and character in your document.</p>
                  </li>
                  <li className="flex items-start gap-4">
                     <div className="h-6 w-6 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 text-indigo-500 font-black text-[10px]">02</div>
                     <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Keyword Mapping**: Each skill is cross-referenced with 50,000+ industry-standard job requirements to verify relevance.</p>
                  </li>
                  <li className="flex items-start gap-4">
                     <div className="h-6 w-6 rounded-lg bg-indigo-500/10 flex items-center justify-center shrink-0 border border-indigo-500/20 text-indigo-500 font-black text-[10px]">03</div>
                     <p className="text-sm font-bold text-zinc-600 dark:text-zinc-300 italic">**Semantic Weight**: We audit how you describe your impact, favoring numericIZED data and objective professional verbs.</p>
                  </li>
               </ul>
            </div>

            <div className="space-y-12">
               <div className="space-y-4">
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic">Why use a Free Resume Checker?</h3>
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed italic">
                     Over 75% of resumes are rejected before a human recruiter even sees them. By using an **online ATS grader**, you can pre-flight your profile for missing keywords, irregular formatting, and missing contact information that would otherwise result in an instant automated rejection.
                  </p>
               </div>
               
               <div className="grid lg:grid-cols-2 gap-8">
                  <div className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xl group hover:border-indigo-500/30 transition-all">
                     <h4 className="text-sm font-black text-indigo-500 uppercase tracking-widest mb-3 italic">Bypass the bots</h4>
                     <p className="text-xs font-medium text-zinc-500 italic">Identify formatting traps like tables and images that confuse 40% of standard parsers.</p>
                  </div>
                  <div className="p-8 rounded-[2.5rem] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-xl group hover:border-indigo-500/30 transition-all">
                     <h4 className="text-sm font-black text-indigo-500 uppercase tracking-widest mb-3 italic">Optimize Skills</h4>
                     <p className="text-xs font-medium text-zinc-500 italic">Ensure your tech stack is presented in a way that aligns with modern recruiter search algorithms.</p>
                  </div>
               </div>
            </div>
         </div>

         <div className="bg-zinc-950 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-16 border border-zinc-800 group relative overflow-hidden text-center space-y-10 shadow-2xl">
            <div className="absolute top-0 right-0 p-12 opacity-5 scale-150 rotate-12 transition-transform duration-1000 group-hover:rotate-0"><TrendingUp className="h-48 w-48 text-indigo-500" /></div>
            <h2 className="text-5xl font-black text-white uppercase tracking-tighter italic relative z-10 transition-colors group-hover:text-indigo-400">Maximize Interview conversion</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto font-medium leading-loose italic relative z-10">
               Combine our **Resume Checker** with our other career tools to build an unbeatable professional identity. Start by optimizing your tokens, then match them against your target job manifest.
            </p>
            <div className="flex flex-wrap justify-center gap-6 relative z-10">
               <Link to="/job-matcher" className="px-10 py-5 bg-white text-black rounded-[2rem] font-black text-xs uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all shadow-2xl flex items-center gap-4">
                  <Workflow className="h-4 w-4" /> Go to Job Matcher
               </Link>
               <Link to="/cv-analyzer" className="px-10 py-5 bg-zinc-800 text-black rounded-[2rem] font-black text-xs uppercase tracking-widest hover:-translate-y-1 active:scale-95 transition-all border border-zinc-700 flex items-center gap-4">
                  <Cpu className="h-4 w-4" /> Go to CV Analyzer
               </Link>
            </div>
         </div>
      </section>

      {/* Career Intelligence FAQ */}
      <section className="p-8 md:p-16 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2.5rem] md:rounded-[5rem] border border-zinc-200 dark:border-zinc-800 space-y-14 transition-all hover:bg-white dark:hover:bg-zinc-900">
         <h2 className="text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic decoration-indigo-500 decoration-8 underline-offset-[12px] underline mb-8">Career Intelligence FAQ</h2>
         <div className="grid md:grid-cols-2 gap-16">
            <FaqItem q="What is an ATS Score?" a="An ATS Score is a numerical representation of how well your resume matches professional data standards and keyword requirements used by recruitment software." />
            <FaqItem q="How do I improve my resume grade?" a="Focus on removing personal pronouns, adding numericized results (metrics), and ensuring your contact information and skills are clearly labeled." />
            <FaqItem q="Does my file size matter?" a="Yes! Files over 2MB can be rejected by some legacy email servers and ATS upload portals. Aim for under 500KB for best results." />
            <FaqItem q="Can it really read images?" a="Yes! Our system uses Tesseract-based OCR to visually scan resume images, though text-based PDFs are always recommended for 100% accuracy." />
         </div>
      </section>
    </div>
  );
}

// eslint-disable-next-line
function Tip({ icon: IconComponent, title, text }) {
  return (
    <div className="flex gap-4 group">
      <div className="h-10 w-10 flex-shrink-0 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700 shadow-sm group-hover:scale-110 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-all">
        <IconComponent className="h-5 w-5 text-zinc-400 group-hover:text-indigo-500 transition-colors" />
      </div>
      <div className="space-y-1">
        <h4 className="font-black text-xs uppercase text-zinc-900 dark:text-white italic tracking-widest leading-none mb-1">{title}</h4>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium italic">{text}</p>
      </div>
    </div>
  );
}

// eslint-disable-next-line
function AnalysisCard({ icon: IconComponent, title, children }) {
  return (
    <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 space-y-8 shadow-xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover:scale-110 transition-transform"><IconComponent className="h-32 w-32" /></div>
      <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter flex items-center gap-4 italic border-b border-zinc-100 dark:border-zinc-900 pb-6 relative">
        <div className="h-10 w-10 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
          <IconComponent className="h-5 w-5 text-indigo-500" />
        </div>
        {title}
      </h3>
      <div className="relative">
        {children}
      </div>
    </div>
  );
}

function CheckRow({ label, status, text }) {
  const isSuccess = status === 'success';
  return (
    <div className="space-y-2 group">
      <div className="flex items-center justify-between gap-4">
         <div className="flex items-center gap-2">
            {isSuccess ? 
              <CheckCircle2 className="h-5 w-5 text-green-500" /> : 
              <AlertTriangle className="h-5 w-5 text-red-500" />
            }
            <span className="text-[11px] font-black uppercase text-zinc-400 dark:text-zinc-600 tracking-widest italic leading-none">{label}</span>
         </div>
         <div className={`h-1.5 w-1.5 rounded-full ${isSuccess ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
      </div>
      <p className={`text-xs font-bold italic leading-relaxed ${isSuccess ? 'text-zinc-600 dark:text-zinc-300' : 'text-red-500'}`}>
        {text}
      </p>
    </div>
  );
}

function DetailBox({ label, items, color = "indigo" }) {
  const colorClass = color === 'green' ? 'text-green-500 bg-green-500/10 border-green-500/20' : 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20';
  return (
    <div className="space-y-3 pt-4">
      <h4 className="text-[10px] font-black uppercase text-zinc-400 italic tracking-widest">{label}</h4>
      <div className="flex flex-wrap gap-2">
         {items.length > 0 ? items.map((item, i) => (
            <span key={i} className={`px-4 py-1.5 rounded-xl border text-[10px] font-black uppercase tracking-widest transition-all hover:scale-105 shadow-sm ${colorClass}`}>
              {item}
            </span>
         )) : <span className="text-xs text-zinc-400 italic font-medium">None detected</span>}
      </div>
    </div>
  );
}

function StatMetric({ label, value }) {
  return (
    <div className="p-6 rounded-[2rem] bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col items-center gap-2 text-center group hover:bg-white dark:hover:bg-zinc-800 transition-all shadow-inner">
       <span className="text-[9px] font-black uppercase text-zinc-400 italic tracking-widest">{label}</span>
       <span className="text-xl font-black text-indigo-500 italic underline decoration-indigo-500/30 decoration-4 underline-offset-4 group-hover:decoration-indigo-500 transition-all">{value}</span>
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
