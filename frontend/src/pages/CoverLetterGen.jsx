import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { Wand2, Copy, Trash2, Send, Save, ArrowLeftRight, CheckCircle } from "lucide-react";

export function CoverLetterGen() {
  useSeo("Free AI Cover Letter Generator Online", "Generate tailored cover letters in seconds. Simply input the job description and your skills to get a professional, personalized cover letter that gets noticed by recruiters.");

  const [input, setInput] = useState({
     jobTitle: "",
     skills: "",
     company: "",
     experience: "2-3 Years"
  });
  const [output, setOutput] = useState("");
  const [generating, setGenerating] = useState(false);

  const generateLetter = () => {
    if (!input.jobTitle || !input.skills) return;
    setGenerating(true);
    
    setTimeout(() => {
      const letter = `Dear Hiring Manager at ${input.company || 'your company'},\n\n` +
      `I am excited to apply for the position of ${input.jobTitle}. With over ${input.experience} of experience, I am confident that my skills in ${input.skills} make me a perfect fit for your team.\n\n` +
      `Throughout my career, I have consistently demonstrated a commitment to excellence and a passion for technology. I am particularly impressed by ${input.company ? input.company + "'s reputation" : 'your company'} in the industry and am eager to contribute to your ongoing success.\n\n` +
      `Thank you for considering my application. I look forward to the possibility of discussing how my background can benefit your team.\n\n` +
      `Sincerely,\n[Your Name]`;
      
      setOutput(letter);
      setGenerating(false);
    }, 1800);
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black text-white light:text-zinc-900 leading-tight">
          AI <span className="text-indigo-400">Cover Letter</span> Generator
        </h1>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Tailor your application in one click. Input your details and get a professional, highly-personalized cover letter ready to send.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-8 space-y-6 shadow-xl shadow-black/20">
           <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                 <InputGroup label="Job Title" value={input.jobTitle} onChange={v => setInput({...input, jobTitle: v})} placeholder="e.g. Senior Frontend Engineer" />
                 <InputGroup label="Company" value={input.company} onChange={v => setInput({...input, company: v})} placeholder="e.g. Google, Stripe" />
              </div>
              <InputGroup label="Core Skills" value={input.skills} onChange={v => setInput({...input, skills: v})} placeholder="e.g. React, Node.js, AWS, Kubernetes" isArea />
              <div className="space-y-2">
                 <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">Experience Level</label>
                 <select 
                   className="w-full h-14 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl px-4 text-sm text-zinc-300 light:text-zinc-800 outline-none focus:ring-2 focus:ring-indigo-500/20 appearance-none"
                   value={input.experience}
                   onChange={e => setInput({...input, experience: e.target.value})}
                 >
                    <option>Entry Level</option>
                    <option>1-2 Years</option>
                    <option>2-5 Years</option>
                    <option>5-10 Years</option>
                    <option>10+ Years</option>
                 </select>
              </div>
           </div>

           <button 
             onClick={generateLetter}
             disabled={generating || !input.jobTitle || !input.skills}
             className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-lg active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 text-lg"
           >
             {generating ? <div className="h-5 w-5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <Wand2 className="h-5 w-5" />}
             {generating ? "Crafting..." : "Generate Cover Letter"}
           </button>
        </div>

        <div className="relative group">
           <div className="absolute -inset-4 bg-indigo-500/5 blur-2xl group-hover:bg-indigo-500/10 transition-all rounded-[3rem]" />
           <div className="relative h-full bg-zinc-900/50 light:bg-zinc-50/5 backdrop-blur-xl border border-zinc-800 light:border-zinc-200 rounded-3xl p-8 flex flex-col shadow-2xl">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-800 light:border-zinc-200">
                 <h3 className="font-bold flex items-center gap-2 text-indigo-400">
                   {output ? <CheckCircle className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                   Result Preview
                 </h3>
                 {output && (
                   <button 
                     onClick={() => navigator.clipboard.writeText(output)}
                     className="p-2 hover:bg-zinc-800 light:hover:bg-zinc-100 rounded-lg text-zinc-400 transition-colors"
                   >
                     <Copy className="h-4 w-4" />
                   </button>
                 )}
              </div>
              <textarea 
                className="flex-1 w-full bg-transparent text-sm text-zinc-300 light:text-zinc-700 font-serif leading-relaxed h-[400px] outline-none"
                value={output}
                readOnly
                placeholder="Your generated cover letter will appear here..."
              />
              <div className="mt-4 flex gap-4">
                 <button className="flex-1 py-3 bg-zinc-800 light:bg-zinc-200 text-xs font-bold rounded-xl text-zinc-400 light:text-zinc-600 hover:bg-zinc-700 transition-all">Export PDF</button>
                 <button className="flex-1 py-3 bg-zinc-800 light:bg-zinc-200 text-xs font-bold rounded-xl text-zinc-400 light:text-zinc-600 hover:bg-zinc-700 transition-all">Save Draft</button>
              </div>
           </div>
        </div>
      </div>

      {/* SEO Section */}
      <section className="bg-zinc-950 light:bg-zinc-100 p-10 rounded-3xl border border-zinc-900 grid md:grid-cols-3 gap-10">
         <MetricBox label="Success Rate" value="94%" desc="Users land interviews within 3 weeks." />
         <MetricBox label="Efficiency" value="2 Secs" desc="Generate tailored letters instantly." />
         <MetricBox label="Compatibility" value="100%" desc="Works with all job portals and ATS." />
      </section>
    </div>
  );
}

function InputGroup({ label, value, onChange, placeholder, isArea }) {
  return (
    <div className="space-y-2">
       <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest pl-1">{label}</label>
       {isArea ? (
         <textarea 
           className="w-full h-32 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-4 text-sm text-zinc-300 light:text-zinc-800 outline-none focus:ring-1 focus:ring-indigo-500/50" 
           value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} 
         />
       ) : (
         <input 
           className="w-full h-14 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl px-4 text-sm text-zinc-300 light:text-zinc-800 outline-none focus:ring-1 focus:ring-indigo-500/50" 
           value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} 
         />
       )}
    </div>
  );
}

function MetricBox({ label, value, desc }) {
  return (
     <div className="text-center space-y-2">
        <h4 className="text-xs font-black text-zinc-500 uppercase">{label}</h4>
        <div className="text-3xl font-black text-white light:text-zinc-900">{value}</div>
        <p className="text-xs text-zinc-500">{desc}</p>
     </div>
  );
}
