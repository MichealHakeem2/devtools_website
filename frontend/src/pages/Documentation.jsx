import React from "react";
import { useSeo } from "../hooks/useSeo";
import { 
  FileText, Search, PenTool, UserPlus, 
  SearchCode, FileUp, Database, Code2, Regex, TextCursorInput,
  ShieldCheck, Lock, Fingerprint, Activity,
  Globe, ClipboardList, 
  Sparkles, Terminal, Cpu, Workflow, Target
} from "lucide-react";

export function Documentation() {
  useSeo("Documentation - QuickDevTools Project Architecture", "Comprehensive guide and architectural overview of the QuickDevTools professional utility platform.");

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 space-y-24">
      {/* Hero Header */}
      <section className="text-center space-y-8 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-[10px] uppercase font-black tracking-widest italic animate-pulse">
           <Cpu className="h-4 w-4" /> System Architecture Overview
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
          Project <span className="text-indigo-500">Manifest</span>
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto text-lg md:text-xl font-medium leading-relaxed italic border-l-4 border-indigo-500/20 pl-8 text-left md:text-center">
          QuickDevTools is an elite hub of high-performance developer and career utilities designed for speed, privacy, and visual excellence. All system logic is executed **100% locally** on-device.
        </p>
      </section>

      {/* Grid Architecture */}
      <div className="grid lg:grid-cols-2 gap-12">
        <DocsSection title="1. Career & Professional Suite" icon={BriefcaseIcon} color="indigo">
          <DocsItem 
            icon={FileText} 
            title="Resume Checker" 
            text="A premium ATS (Applicant Tracking System) scanner that computes a Grade (A-F) for your resume. It supports PDF/Image uploads and provides deep lexical and semantic analysis, including phone/email/LinkedIn detection, word counts, and achievement quantification."
          />
          <DocsItem 
            icon={Target} 
            title="CV Skill Analyzer" 
            text="A technical-focused auditor that decodes your CV to identify your 'Tier' (S-Tier to Junior). It automatically catalogs your technical stack (Frontend, Backend, Cloud) and highlights critical skill gaps compared to industry standards."
          />
          <DocsItem 
            icon={SearchCode} 
            title="Job Description Matcher" 
            text="A comparison engine that measures the 'Integrity Match' between your resume and a specific job posting. It identifies exactly which 'Power Tokens' you are missing to rank higher in recruiter searches."
          />
          <DocsItem 
            icon={PenTool} 
            title="Cover Letter Generator" 
            text="An AI-driven generator that crafts tailored cover letters based on your skills, target job title, and company details."
          />
          <DocsItem 
            icon={UserPlus} 
            title="LinkedIn Bio Architect" 
            text="Generates high-authority LinkedIn headlines and bios using four strategic tones: Professional, Creative, Concise, and Technical."
          />
        </DocsSection>

        <DocsSection title="2. Developer & Coding Utilities" icon={Terminal} color="emerald">
          <DocsItem 
            icon={FileUp} 
            title="JSON Formatter & Validator" 
            text="Beautifies, minifies, and validates JSON data for clean debugging and data serialization."
          />
          <DocsItem 
            icon={Code2} 
            title="HTML to JSX Converter" 
            text="Effortlessly converts standard HTML snippets into React-compatible JSX code, handling attribute renaming intelligently." 
          />
          <DocsItem 
            icon={Database} 
            title="SQL Formatter" 
            text="Standardizes SQL queries for better readability across various dialects (MySQL, PostgreSQL, etc.)."
          />
          <DocsItem 
            icon={Regex} 
            title="Regex Tester" 
            text="An interactive sandbox to write and debug Regular Expressions with real-time highlighting and pattern validation."
          />
          <DocsItem 
            icon={TextCursorInput} 
            title="Text Diff & Comparison" 
            text="Analyzes two blocks of text to highlight additions, deletions, and changed words with high visual clarity."
          />
        </DocsSection>

        <DocsSection title="3. Security & Cryptography" icon={Lock} color="rose">
          <DocsItem 
            icon={ShieldCheck} 
            title="JWT Decoder" 
            text="Instantly decodes JSON Web Tokens (JWT) to view header and payload data without sending tokens to any server. 100% Secure."
          />
          <DocsItem 
            icon={Fingerprint} 
            title="Password Generator" 
            text="Creates entropy-rich, secure passwords with customizable length and symbol sets for maximum security."
          />
          <DocsItem 
            icon={Activity} 
            title="Bcrypt & SHA256 Hashers" 
            text="Securely generates cryptographic hashes for passwords and data integrity verification."
          />
          <DocsItem 
            icon={Workflow} 
            title="Base64 Encoder/Decoder" 
            text="Industrial-grade tool for binary-to-text encoding and decoding, ideal for handling data URLs and headers."
          />
        </DocsSection>

        <DocsSection title="4. SEO & Web Optimization" icon={Globe} color="blue">
          <DocsItem 
            icon={Search} 
            title="Meta Tag Generator" 
            text="Creates SEO-optimized meta tags for Google, Facebook (OpenGraph), and Twitter (X) to improve social shareability."
          />
          <DocsItem 
            icon={ClipboardList} 
            title="Robots.txt & Sitemap Generator" 
            text="Generates search engine crawler instructions and site indexes to improve search visibility and crawl budget."
          />
          <DocsItem 
            icon={Sparkles} 
            title="Keyword Density Analyzer" 
            text="Scans text to identify the most frequent terms, helping optimize content for specific search intents."
          />
        </DocsSection>
      </div>

      {/* Philosophy Section */}
      <section className="bg-zinc-50 dark:bg-zinc-900/50 rounded-[5rem] p-16 border border-zinc-200 dark:border-zinc-800 space-y-12 group hover:bg-white dark:hover:bg-zinc-900 transition-all duration-1000 text-center">
         <h2 className="text-4xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic">Technical Philosophy</h2>
         <div className="grid md:grid-cols-3 gap-12">
            <PhilosophyCard title="Privacy First" text="Calculations are handled locally. Your data manifest never leaves your browser sandbox." />
            <PhilosophyCard title="Performance" text="Built for speed with zero bloat. Every tool initializes in under 50ms on modern browsers." />
            <PhilosophyCard title="Accessibility" text="Fully responsive, keyboard navigable, and WCAG-compliant interface architecture." />
         </div>
      </section>
    </div>
  );
}

function DocsSection({ title, icon: SectionIcon, color, children }) {
  const colorClass = {
    indigo: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20 shadow-indigo-500/10",
    emerald: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20 shadow-emerald-500/10",
    rose: "text-rose-500 bg-rose-500/10 border-rose-500/20 shadow-rose-500/10",
    blue: "text-blue-500 bg-blue-500/10 border-blue-500/20 shadow-blue-500/10",
  }[color];

  return (
    <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[4rem] p-12 space-y-10 shadow-xl relative overflow-hidden group">
      <div className={`absolute top-0 right-0 p-12 opacity-[0.02] group-hover:scale-150 transition-transform duration-[2s] pointer-events-none`}><SectionIcon className="h-64 w-64" /></div>
      <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter flex items-center gap-6 italic border-b border-zinc-100 dark:border-zinc-900 pb-8 relative z-10">
        <div className={`h-12 w-12 rounded-[1.5rem] flex items-center justify-center border ${colorClass}`}>
          <SectionIcon className="h-6 w-6" />
        </div>
        {title}
      </h3>
      <div className="space-y-10 relative z-10">
        {children}
      </div>
    </div>
  );
}

function DocsItem({ icon: ItemIcon, title, text }) {
  return (
    <div className="flex gap-6 group/item">
      <div className="h-10 w-10 flex-shrink-0 rounded-xl bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200 dark:border-zinc-800 group-hover/item:border-indigo-500/30 transition-all">
        <ItemIcon className="h-4 w-4 text-zinc-400 group-hover/item:text-indigo-500 transition-colors" />
      </div>
      <div className="space-y-2">
        <h4 className="text-sm font-black text-zinc-900 dark:text-white uppercase tracking-widest italic">{title}</h4>
        <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-relaxed font-medium italic">{text}</p>
      </div>
    </div>
  );
}

function PhilosophyCard({ title, text }) {
  return (
    <div className="space-y-4 group">
       <div className="h-px w-12 bg-indigo-500/30 mx-auto group-hover:w-24 transition-all" />
       <h4 className="text-xl font-black text-zinc-900 dark:text-white uppercase tracking-tight italic">{title}</h4>
       <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium italic leading-relaxed">{text}</p>
    </div>
  );
}

function BriefcaseIcon({ className }) {
    return <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>;
}
