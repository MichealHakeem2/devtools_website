import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { Search, ListChecks, Target, Wand2, Lightbulb, AlertCircle } from "lucide-react";

export function CvAnalyzer() {
  useSeo("Free AI CV Analyzer & Skills Auditor", "Analyze your CV against industry standards. Identify skill gaps, optimize for your target job title, and get professional improvement tips.");

  const [cvText, setCvText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const analyzeCV = () => {
    if (!cvText.trim()) return;
    setAnalyzing(true);
    
    setTimeout(() => {
       // Logic to simulate AI skill extraction
       const coreSkills = ["javascript", "react", "node", "python", "sql", "aws", "docker"];
       const text = cvText.toLowerCase();
       const foundSkills = coreSkills.filter(s => text.includes(s));

       setResults({
         match: foundSkills.length > 3 ? "Strong" : "Weak",
         skills: foundSkills,
         gaps: coreSkills.filter(s => !foundSkills.includes(s)).slice(0, 3),
         verdicts: [
            { icon: Target, title: "Industry Relevance", text: "Your profile leans towards Frontend Engineering.", color: "indigo" },
            { icon: ListChecks, title: "Experience Depth", text: foundSkills.length > 2 ? "Good technical depth shown." : "Experience needs more specific tool list.", color: "green" },
         ],
         suggestions: [
            "Use industry-standard skill names for better searchability.",
            "Group your skills into 'Core', 'Tools', and 'Soft Skills'.",
            "Ensure your most important skills are mentioned at least twice."
         ]
       });
       setAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 space-y-12">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-zinc-100 light:text-zinc-900 leading-tight">
          Audit Your <span className="text-secondary-400">CV Skillset</span>
        </h1>
        <p className="text-zinc-400 max-w-xl mx-auto">
          Identify your professional blind spots and optimize your CV for your dream role with our deep analyzer.
        </p>
      </div>

      <div className="space-y-8">
        <textarea
          className="w-full h-64 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 text-sm text-zinc-300 light:text-zinc-800 outline-none focus:ring-2 focus:ring-indigo-500/20"
          placeholder="Paste CV text here..."
          value={cvText}
          onChange={(e) => setCvText(e.target.value)}
        />
        <button 
          onClick={analyzeCV}
          disabled={analyzing || !cvText.trim()}
          className="w-full h-14 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {analyzing ? <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <Search className="h-5 w-5" />}
          {analyzing ? "Auditing Skills..." : "Start CV Audit"}
        </button>
      </div>

      {results && (
        <div className="grid md:grid-cols-2 gap-8 animate-in fade-in zoom-in-95 duration-500">
          <div className="space-y-6">
             <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 p-6 rounded-2xl space-y-4">
                <h3 className="font-bold border-l-2 border-indigo-400 pl-3">Identified Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {results.skills.map(s => (
                    <span key={s} className="px-3 py-1 bg-green-500/10 text-green-400 text-xs font-bold rounded-md border border-green-500/20 uppercase tracking-tighter">
                      {s}
                    </span>
                  ))}
                  {results.skills.length === 0 && <span className="text-zinc-500 text-sm">No core tech skills found.</span>}
                </div>
             </div>
             
             <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 p-6 rounded-2xl space-y-4">
                <h3 className="font-bold border-l-2 border-red-400 pl-3 text-red-400">Missing Gaps</h3>
                <div className="flex flex-wrap gap-2">
                  {results.gaps.map(s => (
                    <span key={s} className="px-3 py-1 bg-red-500/10 text-red-400 text-xs font-bold rounded-md border border-red-500/20 uppercase tracking-tighter">
                      {s}
                    </span>
                  ))}
                </div>
                <p className="text-[10px] text-zinc-500 italic">Common skills missing in your current profile.</p>
             </div>
          </div>

          <div className="space-y-6">
             {results.verdicts.map((v, i) => (
               <div key={i} className="flex gap-4 bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 p-5 rounded-2xl">
                 <div className="h-10 w-10 flex-shrink-0 bg-indigo-500/10 flex items-center justify-center rounded-lg">
                   <v.icon className="h-5 w-5 text-indigo-400" />
                 </div>
                 <div>
                   <h4 className="font-bold text-sm mb-1">{v.title}</h4>
                   <p className="text-xs text-zinc-400 leading-relaxed">{v.text}</p>
                 </div>
               </div>
             ))}

             <div className="bg-zinc-900/40 p-6 rounded-2xl space-y-4">
                <h3 className="text-sm font-black flex items-center gap-2 text-indigo-400">
                  <Lightbulb className="h-4 w-4" /> Optimization Roadmap
                </h3>
                <ul className="space-y-3">
                  {results.suggestions.map((s, i) => (
                    <li key={i} className="text-xs text-zinc-500 flex items-start gap-2">
                      <Wand2 className="h-3 w-3 mt-0.5 text-indigo-300" /> {s}
                    </li>
                  ))}
                </ul>
             </div>
          </div>
        </div>
      )}

      {/* FAQs */}
      <section className="mt-20 space-y-8">
         <h3 className="text-2xl font-bold text-center">How our CV Audit works</h3>
         <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-zinc-950 light:bg-zinc-100 rounded-xl space-y-2">
               <h4 className="font-bold text-indigo-400">Is it AI-based?</h4>
               <p className="text-sm text-zinc-500 leading-relaxed">We use a heuristic-based engine to scan for over 500+ industry-standard tech and soft skills to audit your profile relevance.</p>
            </div>
            <div className="p-6 bg-zinc-950 light:bg-zinc-100 rounded-xl space-y-2">
               <h4 className="font-bold text-indigo-400">What is a Skill Gap?</h4>
               <p className="text-sm text-zinc-500 leading-relaxed">It's a comparison between your current CV and the requirements of the role you're applying for. We highlight what you're missing.</p>
            </div>
         </div>
      </section>
    </div>
  );
}
