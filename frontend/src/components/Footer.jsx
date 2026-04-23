/* eslint-disable no-unused-vars */
import { Link } from "react-router-dom";
import { 
  Github, Twitter, Linkedin, Terminal,
  ShieldCheck, Heart, ArrowRight, Mail
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-zinc-950 border-t border-zinc-900 pt-20 pb-12 px-6 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-30" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic leading-none">
              QuickDev<span className="text-indigo-500">Tools</span>Hub
            </h3>
            <p className="text-sm text-zinc-500 font-medium italic leading-loose">
              High-performance, privacy-first developer utilities. 30+ tools for engineers, recruiters, and creators. All processed 100% in-browser.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <SocialLink icon={Github} href="#" label="GitHub" />
            <SocialLink icon={Twitter} href="#" label="Twitter" />
            <SocialLink icon={Mail} href="mailto:[EMAIL_ADDRESS]" label="Email" />
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest italic border-b border-zinc-900 pb-2">Career Hub</h4>
          <nav className="flex flex-col gap-4">
            <FooterLink to="/resume-ats-checker" label="Resume ATS Checker" />
            <FooterLink to="/cv-analyzer" label="AI CV Auditor" />
            <FooterLink to="/job-matcher" label="Job Description Matcher" />
            <FooterLink to="/linkedin-bio-generator" label="LinkedIn Optimizer" />
          </nav>
        </div>

        <div className="space-y-8">
          <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest italic border-b border-zinc-900 pb-2">SEO & Security</h4>
          <nav className="flex flex-col gap-4">
            <FooterLink to="/sitemap-generator" label="XML Sitemap Generator" />
            <FooterLink to="/robots-txt-generator" label="Robots.txt Generator" />
            <FooterLink to="/password-generator" label="Secure Passwords" />
            <FooterLink to="/jwt-decoder" label="JWT Inspector" />
          </nav>
        </div>

        <div className="space-y-8">
          <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest italic border-b border-zinc-900 pb-2">Platform</h4>
          <nav className="flex flex-col gap-4">
            <FooterLink to="/documentation" label="System Architecture" />
            <FooterLink to="/guides" label="Knowledge Manifest" />
            <FooterLink to="/glossary" label="Technical Lexicon" />
            <FooterLink to="/about" label="Platform Vision" />
            <FooterLink to="/disclaimer" label="Legal Disclaimer" />
            <FooterLink to="/contact" label="Contact Support" />
            <p className="text-[10px] text-emerald-500/50 font-black uppercase tracking-[0.2em] italic mt-4 flex items-center gap-2 transition-all hover:text-emerald-500">
              <ShieldCheck className="h-3 w-3" /> Secure Browser Context
            </p>
          </nav>
        </div>

        <div className="space-y-8">
          <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest italic border-b border-zinc-900 pb-2">Nodes</h4>
          <div className="grid grid-cols-2 gap-4">
            <SocialLink href="#" icon={Github} label="GitHub Manifest" />
            <SocialLink href="#" icon={Twitter} label="Twitter Protocol" />
            <SocialLink href="#" icon={Linkedin} label="LinkedIn Signal" />
            <SocialLink href="mailto:[EMAIL_ADDRESS]" icon={Mail} label="Email Uplink" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-zinc-900 pt-12 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left transition-all">
        <div className="space-y-2">
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest italic">
            © {currentYear} QuickDevToolsHub Platform. All Rights Reserved.
          </p>
          <div className="flex gap-6 justify-center md:justify-start">
             <Link to="/privacy" className="text-[9px] text-zinc-700 hover:text-indigo-400 font-bold uppercase italic tracking-widest transition-colors">Privacy Policy</Link>
             <Link to="/terms" className="text-[9px] text-zinc-700 hover:text-indigo-400 font-bold uppercase italic tracking-widest transition-colors">Terms of Service</Link>
          </div>
        </div>
        
        <div className="flex items-center gap-3 text-zinc-600 text-[10px] font-black uppercase tracking-widest italic group bg-zinc-900/30 px-6 py-3 rounded-full border border-zinc-900 hover:border-indigo-500/20 transition-all">
          Built with <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 animate-pulse" /> for the Global Dev Community
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ to, label }) {
  return (
    <Link 
      to={to} 
      className="text-sm font-bold text-zinc-400 hover:text-indigo-400 italic transition-all hover:translate-x-1 inline-flex items-center group/link"
    >
      {label}
      <ArrowRight className="h-3 w-3 ml-2 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
    </Link>
  );
}

function SocialLink({ icon: PassedIcon, href, label }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="h-10 w-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-white hover:border-indigo-500 transition-all shadow-xl group"
      aria-label={label}
    >
      <PassedIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
    </a>
  );
}
