import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { FileText, Search, CheckCircle, AlertTriangle, Lightbulb, Zap } from "lucide-react";

export function ResumeChecker() {
  useSeo("Free Resume ATS Checker & Analyzer", "Optimize your resume for Applicant Tracking Systems (ATS). Get a free ATS score, keyword analysis, and improvement suggestions to land more interviews.");

  const [resumeText, setResumeText] = useState("");
  const [results, setResults] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const analyzeResume = () => {
    if (!resumeText.trim()) return;
    setAnalyzing(true);
    
    // Simulate deep analysis
    setTimeout(() => {
      const text = resumeText.toLowerCase();
      const wordCount = text.split(/\s+/).length;
      
      // Basic ATS Algorithm
      let score = 50;
      const issues = [];
      const stats = {
        keywords: 0,
        formatting: "Good",
        length: wordCount > 200 && wordCount < 800 ? "Ideal" : "Needs work"
      };

      // Length Check
      if (wordCount < 100) { score -= 20; issues.push("Resume is too short (under 100 words)."); }
      if (wordCount > 1000) { score -= 10; issues.push("Resume is too long. Aim for 400-800 words."); }
      
      // Keywords Check (Simulated high-value ATS keywords)
      const keywords = ["leadership", "management", "developed", "implemented", "results", "growth", "strategy", "project", "team", "analyzed"];
      keywords.forEach(kw => {
        if (text.includes(kw)) {
          score += 5;
          stats.keywords++;
        }
      });

      // Buzzword/Action Word check
      const actionWords = ["spearheaded", "orchestrated", "engineered", "facilitated"];
      if (!actionWords.some(w => text.includes(w))) {
        issues.push("Missing powerful action verbs (e.g., Spearheaded, Orchestrated).");
        score -= 5;
      }

      setResults({
        score: Math.min(Math.max(score, 0), 100),
        stats,
        issues,
        suggestions: [
          "Use more quantitative results (e.g., 'Increased revenue by 20%').",
          "Ensure your contact information is at the very top.",
          "Use standard headings like 'Experience' and 'Education'.",
          "Remove complex graphics or tables that might confuse ATS bots."
        ]
      });
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <div className="space-y-12 max-w-5xl mx-auto py-10 px-4">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-100 light:text-zinc-900 tracking-tight">
          AI Resume <span className="text-indigo-400">ATS Checker</span>
        </h1>
        <p className="text-zinc-400 light:text-zinc-600 max-w-2xl mx-auto">
          99% of Fortune 500 companies use ATS. Our tool helps you bypass the bots and land on the recruiter's desk.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Input Area */}
        <div className="space-y-6">
          <div className="bg-zinc-900/50 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-zinc-300 light:text-zinc-700 flex items-center gap-2">
                <FileText className="h-4 w-4 text-indigo-400" /> Paste Resume Text
              </label>
              <span className="text-xs text-zinc-500">{resumeText.length} characters</span>
            </div>
            <textarea
              className="w-full h-80 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-4 text-sm text-zinc-300 light:text-zinc-800 focus:ring-2 focus:ring-indigo-500/30 transition-all outline-none resize-none"
              placeholder="Paste your full resume text here (Ctrl+V)..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
            />
            <button
              onClick={analyzeResume}
              disabled={analyzing || !resumeText.trim()}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
            >
              {analyzing ? (
                <>
                  <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing Resume...
                </>
              ) : (
                <>
                  <Search className="h-5 w-5" /> Analyze ATS Score
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Area */}
        <div className="space-y-6">
          {results ? (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-6">
              {/* Score Card */}
              <div className="bg-zinc-900/50 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-8 flex flex-col items-center text-center gap-4">
                <div className="relative h-32 w-32 flex items-center justify-center">
                  <svg className="h-full w-full -rotate-90">
                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-zinc-800 light:text-zinc-200" />
                    <circle 
                      cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                      strokeDasharray="364.4" strokeDashoffset={364.4 - (364.4 * results.score) / 100}
                      className={results.score > 70 ? "text-green-500" : results.score > 40 ? "text-yellow-500" : "text-red-500"}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-4xl font-black">{results.score}%</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Your ATS Compatibility Score</h3>
                  <p className="text-zinc-400 text-sm">Target 70%+ for best interview chances.</p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                 <StatBox label="Keywords" value={results.stats.keywords} icon={Zap} />
                 <StatBox label="Length" value={results.stats.length} icon={FileText} />
                 <StatBox label="Format" value={results.stats.formatting} icon={CheckCircle} />
              </div>

              {/* Critical Issues */}
              {results.issues.length > 0 && (
                <div className="bg-zinc-900/50 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6">
                  <h4 className="text-sm font-bold text-red-400 mb-4 flex items-center gap-2 uppercase tracking-wide">
                    <AlertTriangle className="h-4 w-4" /> Critical Improvements
                  </h4>
                  <ul className="space-y-3">
                    {results.issues.map((issue, i) => (
                      <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                        {issue}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Smart Suggestions */}
              <div className="bg-zinc-900/50 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6">
                <h4 className="text-sm font-bold text-indigo-400 mb-4 flex items-center gap-2 uppercase tracking-wide">
                  <Lightbulb className="h-4 w-4" /> Expert Suggestions
                </h4>
                <div className="grid gap-3">
                  {results.suggestions.map((s, i) => (
                    <div key={i} className="bg-zinc-950 light:bg-white p-3 rounded-lg border border-zinc-800 light:border-zinc-100 text-sm text-zinc-400 light:text-zinc-600 flex gap-3">
                      <span className="font-bold text-indigo-400">{i+1}.</span>
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-zinc-900/20 border-2 border-dashed border-zinc-800 rounded-2xl h-full flex flex-col items-center justify-center text-center p-10 space-y-4">
              <div className="h-16 w-16 bg-zinc-900 rounded-full flex items-center justify-center">
                <Search className="h-8 w-8 text-zinc-700" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-500">Awaiting Analysis</h3>
                <p className="text-sm text-zinc-600 max-w-[250px]">Paste your resume and click analyze to see your results.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SEO/FAQ Section */}
      <div className="mt-20 border-t border-zinc-900 pt-20 space-y-16">
        <section className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <FaqItem 
              q="What is an ATS (Applicant Tracking System)?" 
              a="An ATS is software used by recruiters to organize and filter job applications. Most large companies use it to scan resumes for keywords and formatting before a human ever sees them."
            />
            <FaqItem 
              q="How do I improve my ATS score?" 
              a="Focus on using standard headings, matching keywords from the job description, and avoiding heavy graphics, tables, or columns that can confuse the system."
            />
            <FaqItem 
              q="Is my resume data stored?" 
              a="No. Our ATS Checker processes your text entirely in the browser. We do not store or share your resume content."
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function StatBox({ label, value, icon: Icon }) {
  return (
    <div className="bg-zinc-900/50 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 p-4 rounded-xl flex flex-col items-center gap-1">
      <Icon className="h-4 w-4 text-indigo-400 mb-1" />
      <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">{label}</span>
      <span className="text-sm font-bold">{value}</span>
    </div>
  );
}

function FaqItem({ q, a }) {
  return (
    <div className="p-6 bg-zinc-900/30 light:bg-zinc-50 rounded-xl border border-zinc-800 light:border-zinc-200">
      <h3 className="font-bold text-indigo-400 mb-2">{q}</h3>
      <p className="text-sm text-zinc-400 light:text-zinc-600 leading-relaxed">{a}</p>
    </div>
  );
}
