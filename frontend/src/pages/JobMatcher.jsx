import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { ScanSearch, FileText, LayoutList, Target, AlertCircle, CheckCircle, Wand2 } from "lucide-react";

export function JobMatcher() {
  useSeo("Free AI Job Description Matcher", "Match your CV against any job description. Get a match percentage, keyword analysis, and tips to tailor your application for specific roles.");

  const [cvText, setCvText] = useState("");
  const [jdText, setJdText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const calculateMatch = () => {
    if (!cvText.trim() || !jdText.trim()) return;
    setAnalyzing(true);
    
    setTimeout(() => {
       const cv = cvText.toLowerCase();
       const jd = jdText.toLowerCase();
       
       // Algorithm: Overlap count
       const jdWords = jd.split(/\W+/).filter(w => w.length > 4);
       const uniqueJdWords = [...new Set(jdWords)];
       const matches = uniqueJdWords.filter(w => cv.includes(w));
       
       const score = Math.round((matches.length / uniqueJdWords.length) * 100) || 12;

       setResults({
         score,
         matchingKeywords: matches.slice(0, 10),
         missingKeywords: uniqueJdWords.filter(w => !cv.includes(w)).slice(0, 8),
         recommendation: score > 70 ? "Highly Compatible" : score > 40 ? "Needs Tailoring" : "Weak Match"
       });
       setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
          AI <span className="text-indigo-400">Job Description</span> Matcher
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Compare your resume against any job posting. See exactly which keywords you're missing and increase your chances of getting an interview.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 sticky top-20 z-0">
         <div className="space-y-4">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
               <FileText className="h-4 w-4 text-indigo-400" /> Your CV Text
            </label>
            <textarea 
              className="w-full h-80 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-sm text-zinc-300 outline-none focus:ring-2 focus:ring-indigo-500/20"
              placeholder="Paste your resume content..."
              value={cvText}
              onChange={e => setCvText(e.target.value)}
            />
         </div>
         <div className="space-y-4">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-2">
               <LayoutList className="h-4 w-4 text-indigo-400" /> Job Description
            </label>
            <textarea 
              className="w-full h-80 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-sm text-zinc-300 outline-none focus:ring-2 focus:ring-indigo-500/20"
              placeholder="Paste the job posting text..."
              value={jdText}
              onChange={e => setJdText(e.target.value)}
            />
         </div>
         <div className="lg:col-span-2">
            <button 
               onClick={calculateMatch}
               disabled={analyzing || !cvText.trim() || !jdText.trim()}
               className="w-full h-16 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all shadow-xl active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
            >
               {analyzing ? <div className="h-6 w-6 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <ScanSearch className="h-6 w-6" />}
               {analyzing ? "Comparing profiles..." : "Match Resume to Job"}
            </button>
         </div>
      </div>

      {results && (
        <div className="grid lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
           <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 flex flex-col items-center justify-center text-center gap-4">
              <div className="relative h-40 w-40 flex items-center justify-center">
                 <svg className="h-full w-full -rotate-90">
                    <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-zinc-800" />
                    <circle 
                      cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="10" fill="transparent" 
                      strokeDasharray="465" strokeDashoffset={465 - (465 * results.score) / 100}
                      className={results.score > 70 ? "text-green-500" : results.score > 40 ? "text-yellow-500" : "text-red-500"}
                      strokeLinecap="round"
                    />
                 </svg>
                 <span className="absolute text-5xl font-black">{results.score}%</span>
              </div>
              <div>
                 <h3 className="text-xl font-bold">{results.recommendation}</h3>
                 <p className="text-zinc-500 text-sm">Match score for this specific role.</p>
              </div>
           </div>

           <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 space-y-6">
              <h3 className="font-bold flex items-center gap-2 text-green-400">
                 <CheckCircle className="h-4 w-4" /> Strong Matches
              </h3>
              <div className="flex flex-wrap gap-2">
                {results.matchingKeywords.map(k => (
                  <span key={k} className="px-3 py-1 bg-green-500/10 text-green-400 text-[10px] font-bold rounded-lg border border-green-500/10 uppercase">{k}</span>
                ))}
              </div>
           </div>

           <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 space-y-6">
              <h3 className="font-bold flex items-center gap-2 text-red-400">
                 <Target className="h-4 w-4" /> Missing Keywords
              </h3>
              <div className="flex flex-wrap gap-2">
                {results.missingKeywords.map(k => (
                  <span key={k} className="px-3 py-1 bg-red-500/10 text-red-500 text-[10px] font-bold rounded-lg border border-red-500/10 uppercase">{k}</span>
                ))}
              </div>
              <div className="pt-4 border-t border-zinc-800">
                 <button className="text-xs font-bold text-indigo-400 flex items-center gap-1 hover:text-indigo-300">
                    <Wand2 className="h-3 w-3" /> Auto-suggest skills for this JD
                 </button>
              </div>
           </div>
        </div>
      )}

      {/* SEO Bottom Section */}
      <section className="mt-20 border-t border-zinc-900 py-20 px-4 grid md:grid-cols-2 gap-16">
         <div className="space-y-4">
            <h2 className="text-2xl font-bold">Why Keywords Matter for Job Searching</h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
               Most companies use filtering automated software to score your resume against the job description. If you don't use the same terminology they do, your application might be rejected before a human ever sees it. Job matching tools help you close that gap.
            </p>
         </div>
         <div className="bg-indigo-600/5 rounded-3xl p-8 flex items-center gap-6">
            <div className="h-16 w-16 shrink-0 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400">
               <AlertCircle className="h-8 w-8" />
            </div>
            <div>
               <h4 className="font-bold">Pro Tip</h4>
               <p className="text-xs text-zinc-500">Don't just copy-paste. Weave these keywords into your experience descriptions naturally.</p>
            </div>
         </div>
      </section>
    </div>
  );
}
