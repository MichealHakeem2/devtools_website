import { useSeo } from "../../hooks/useSeo";
import { Link } from "react-router-dom";
import { Code, Layers, FileUp, Sparkles, ArrowLeft, Terminal, Cpu, Database, Binary } from "lucide-react";

export function JsonBestPractices() {
  useSeo("JSON Formatting & Schema Best Practices - QuickDevToolsHub", "Master JSON data structuring. Learn about minification, validation, and how to optimize your manifests for production-level web performance.");

  return (
    <div className="max-w-4xl mx-auto py-16 px-6 space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Header */}
      <section className="space-y-6 text-center">
        <Link to="/guides" className="inline-flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-widest italic mb-8 hover:translate-x-[-10px] transition-all"><ArrowLeft className="h-4 w-4" /> Back to Manifest</Link>
        <div className="h-20 w-20 rounded-[2.5rem] bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto shadow-2xl transition-transform hover:rotate-12"><Code className="h-10 w-10 text-blue-500" /></div>
        <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">JSON <span className="text-blue-500">Mastery</span></h1>
        <p className="text-xl text-zinc-500 font-medium italic border-l-4 border-blue-500/20 pl-8 max-w-2xl mx-auto">From high-frequency API responses to global configuration manifests—learn the protocols of the web's primary data language.</p>
      </section>

      {/* Content */}
      <article className="prose dark:prose-invert prose-blue max-w-none space-y-16">
        <section className="space-y-8 bg-zinc-50 dark:bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-100 dark:border-zinc-800 transition-all hover:bg-white dark:hover:bg-zinc-900 shadow-sm group">
          <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic group-hover:text-blue-500 transition-colors">The Ubiquitous Format</h2>
          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium italic">
            JavaScript Object Notation (JSON) is the definitive format for the modern web. Its simplicity is its primary value, and its performance depends on structural integrity. Most developers interact with JSON daily, but few optimize their manifests for edge execution.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
             <div className="p-8 bg-white dark:bg-zinc-950 rounded-[2rem] border border-zinc-100 dark:border-zinc-900 space-y-4">
                <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4"><Database className="h-5 w-5" /></div>
                <h4 className="text-xs font-black text-blue-500 uppercase italic">Key-Value Optimization:</h4>
                <p className="text-[11px] text-zinc-500 italic">Keep keys concise. In large manifests, long keys (e.g. 'user_authentication_identifier') can bloated your payload by up to 40% compared to 'uid'.</p>
             </div>
             <div className="p-8 bg-white dark:bg-zinc-950 rounded-[2rem] border border-zinc-100 dark:border-zinc-900 space-y-4">
                <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mb-4"><Binary className="h-5 w-5" /></div>
                <h4 className="text-xs font-black text-blue-500 uppercase italic">Minification Logic:</h4>
                <p className="text-[11px] text-zinc-500 italic">Formatting is for humans; minification is for machines. Always minify your production JSON manifests to reduce network latency.</p>
             </div>
          </div>
        </section>

        <section className="space-y-12">
           <h2 className="text-3xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic text-center">Architecting High-Speed Data</h2>
           <div className="grid md:grid-cols-2 gap-8">
              <ArchCard 
                icon={Layers} 
                title="Deep Flat Objects" 
                text="Whenever possible, keep your JSON objects flat. Nested objects increase memory complexity during the 'JSON.parse' operation and can slow down your frontend UI thread." 
              />
              <ArchCard 
                icon={FileUp} 
                title="Strict Schema Validation" 
                text="Use a validator during your CI/CD process. One missing comma can crash a production node. Use our JSON Validator to verify your manifests before deployment." 
              />
              <ArchCard 
                icon={Terminal} 
                title="Types Over Strings" 
                text="Use Booleans and Numbers appropriately. Storing the boolean 'true' as a string 'true' wastes space and requires extra parsing logic on the receiver node." 
              />
              <ArchCard 
                icon={Cpu} 
                title="Large Buffer handling" 
                text="For payloads exceeding 1MB, consider streaming JSON or switching to a binary format like Protocol Buffers (Protobuf) for internal communication." 
              />
           </div>
        </section>

        <section className="bg-zinc-950 p-12 rounded-[4rem] border border-zinc-800 space-y-10 relative overflow-hidden group">
           <div className="absolute inset-0 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
           <code className="text-blue-500 font-mono text-[10px] bg-blue-500/10 px-4 py-1.5 rounded-full border border-blue-500/20 mb-4 inline-block">PRODUCTION_PROTOCOL: ACTIVE</code>
           <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic leading-none relative z-10">Best Practice <br /><span className="text-blue-500 underline decoration-8 decoration-blue-500/20 underline-offset-8">Refining Manifest</span></h2>
           <p className="text-sm text-zinc-500 max-w-xl leading-loose italic relative z-10 font-bold">
              Use our <Link to="/json-formatter" className="text-blue-500 underline underline-offset-4 decoration-blue-500/30">Free JSON Formatter & Validator</Link> to ensure your manifests are production-ready. We provide industrial-grade beautification and zero-latency validation.
           </p>
        </section>

        <section className="space-y-10 pb-20">
            <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">Structural Integrity Checklist:</h2>
            <div className="space-y-4">
               {[
                 { q: "Is it valid UTF-8?", a: "JSON must be encoded in UTF-8. Non-standard characters can break parsing on mobile agents." },
                 { q: "Are comments removed?", a: "Standard JSON does not support comments. Including them will cause parse errors in 100% of standard browsers." },
                 { q: "Trailing commas?", a: "Never include a trailing comma after the last key-value pair in an object or array. It is a frequent cause of build failures." },
                 { q: "Quote parity?", a: "All keys and string values must use double quotes. Single quotes are invalid JSON." }
               ].map((item, i) => (
                 <div key={i} className="p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-[2.5rem] border border-zinc-100 dark:border-zinc-800 shadow-sm flex items-center gap-6 group hover:bg-white dark:hover:bg-zinc-950 transition-all">
                    <div className="h-10 w-10 flex-shrink-0 bg-blue-500/10 rounded-xl flex items-center justify-center text-[10px] font-black text-blue-500 border border-blue-500/20">0{i+1}</div>
                    <div>
                       <h4 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-tight italic mb-1">{item.q}</h4>
                       <p className="text-xs text-zinc-500 italic">{item.a}</p>
                    </div>
                 </div>
               ))}
            </div>
        </section>
      </article>
    </div>
  );
}

function ArchCard({ icon: Icon, title, text }) {
  return (
    <div className="p-8 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-[3rem] shadow-sm space-y-4 transition-all hover:shadow-blue-500/5 hover:-translate-y-1 group">
       <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 shadow-lg group-hover:scale-110 transition-transform"><Icon className="h-6 w-6" /></div>
       <h3 className="text-lg font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">{title}</h3>
       <p className="text-[11px] text-zinc-500 dark:text-zinc-500 leading-relaxed font-bold italic">{text}</p>
    </div>
  );
}
