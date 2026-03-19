import { Link } from "react-router-dom";
import { useSeo } from "../hooks/useSeo";
import { useSession } from "../hooks/SessionContext";
import { toolCategories } from "../data/tools";
import { Zap, Code, Lock, ShieldCheck, ArrowRight, User } from "lucide-react";

export function Home() {
  const { guest, loading } = useSession();
  useSeo("All-in-One Free Developer Tools - QuickDevToolsHub", "Fast, clean, and free tools for developers. No signup required.");

  return (
    <div className="space-y-24 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-8 max-w-5xl mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
            <Zap className="h-4 w-4" /> v1.0 is live
          </div>
          
          {!loading && guest && (
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-lg bg-zinc-900/50 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 text-xs text-zinc-400 light:text-zinc-600 animate-in fade-in slide-in-from-top-1 transition-all">
              <User className="h-3.5 w-3.5 text-indigo-400" />
              <span>Welcome back, Guest!</span>
            </div>
          )}
        </div>
        
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-100 light:text-zinc-900 leading-tight">
          All-in-One Free <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
            Developer Tools
          </span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 light:text-zinc-800 leading-relaxed max-w-2xl mx-auto">
          Fast, clean, and completely free online utilities built for developers. 
          Process your data securely right in your browser. No signup required.
        </p>
        <div className="flex justify-center pt-4">
          <a href="#tools-grid" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-lg font-semibold transition-all shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5">
            Start Using Tools <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Tools Grid Section - Full Width */}
      <section id="tools-grid" className="scroll-mt-24 w-full border-t border-zinc-900 light:border-zinc-200 bg-zinc-900/20 light:bg-zinc-50/30 py-24 transition-colors">
        <div className="max-w-[1600px] mx-auto px-4 md:px-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-zinc-100 light:text-zinc-900 mb-4 tracking-tight">Powerful Utilities</h2>
            <p className="text-zinc-400 light:text-zinc-600">Explore our professional tools organized by category.</p>
          </div>

          <div className="space-y-24">
            {toolCategories.map((category) => (
              <div 
                key={category.name} 
                className="space-y-8"
              >
                <div className="flex items-center gap-6">
                  <h2 className="text-xl font-bold text-zinc-100 light:text-zinc-900 min-w-fit uppercase tracking-wider">{category.name}</h2>
                  <div className="h-px w-full bg-zinc-800 light:bg-zinc-200 opacity-50" />
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {category.links.map((tool) => (
                    <ToolCard 
                      key={tool.to}
                      to={tool.to} 
                      icon={tool.icon} 
                      title={tool.name} 
                      desc={tool.description} 
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Full Width */}
      <section className="bg-indigo-600/5 light:bg-zinc-100 border-y border-zinc-800 light:border-zinc-200 py-24 px-4 transition-colors duration-300">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-zinc-100 light:text-zinc-900 mb-4">Why use QuickDevToolsHub?</h2>
            <p className="text-zinc-400 light:text-zinc-600">Designed to be out of your way and insanely fast.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard icon={Zap} title="Lightning Fast ⚡" text="Built using modern web technologies to process data instantly." />
            <FeatureCard icon={Code} title="Free Forever 💸" text="No hidden fees, no premium tiers. Just free tools." />
            <FeatureCard icon={Lock} title="No Login required 🔒" text="Jump straight in. We do not ask for accounts or passwords." />
            <FeatureCard icon={ShieldCheck} title="Developer Friendly 💻" text="Clean UI, keyboard accessible, and simple UX for power users." />
          </div>
        </div>
      </section>
    </div>
  );
}

// eslint-disable-next-line no-unused-vars
function ToolCard({ to, icon: Icon, title, desc }) {
  return (
    <Link 
      to={to} 
      className="group bg-zinc-900 light:bg-white border border-zinc-800 light:border-zinc-200 hover:border-indigo-500/50 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 flex flex-col h-full"
    >
      <div className="h-12 w-12 rounded-lg bg-zinc-950 light:bg-white flex items-center justify-center border border-zinc-800 light:border-zinc-200 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-colors mb-5">
        <Icon className="h-6 w-6 text-zinc-400 light:text-zinc-600 group-hover:text-indigo-400 transition-colors" />
      </div>
      <h3 className="text-xl font-bold text-zinc-100 light:text-zinc-900 mb-2">{title}</h3>
      <p className="text-zinc-400 light:text-zinc-600 text-sm flex-1 leading-relaxed mb-6">{desc}</p>
      <div className="inline-flex items-center text-sm font-semibold text-indigo-400 group-hover:text-indigo-300 transition-colors">
        Open Tool <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}

// eslint-disable-next-line no-unused-vars
function FeatureCard({ icon: Icon, title, text }) {
  return (
    <div className="flex flex-col items-center text-center p-4">
      <div className="h-14 w-14 rounded-full bg-zinc-950 light:bg-zinc-100 border border-zinc-800 light:border-zinc-200 flex items-center justify-center mb-4 text-indigo-400">
        <Icon className="h-7 w-7" />
      </div>
      <h4 className="text-lg font-bold text-zinc-100 light:text-zinc-900 mb-2">{title}</h4>
      <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">{text}</p>
    </div>
  );
}
