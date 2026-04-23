import { useState } from "react";
import { useSeo } from "../hooks/useSeo";
import { 
  Book, Search, Cpu, Globe, 
  Terminal, ShieldCheck, Zap, 
  Code, Binary, Database, Lock, Layers
} from "lucide-react";

const glossaryTerms = [
  { term: "ATS", definition: "Applicant Tracking System. Software used by recruiters to collect, sort, and rank job applications based on keyword matching and structural integrity.", icon: Cpu },
  { term: "Base64", definition: "A binary-to-text encoding scheme that represents binary data in an ASCII string format for safe transmission over text-based protocols.", icon: Binary },
  { term: "Bcrypt", definition: "A password-hashing function based on the Blowfish cipher. It includes a salt to protect against rainbow table attacks and has an adjustable cost factor.", icon: ShieldCheck },
  { term: "Canonical URL", definition: "The preferred URL that search engines should treat as the primary source of content to avoid duplicate content penalties.", icon: Globe },
  { term: "CLS", definition: "Cumulative Layout Shift. A Core Web Vital metric that measures the visual stability of a page during the loading process.", icon: Zap },
  { term: "CORS", definition: "Cross-Origin Resource Sharing. A security mechanism that allows restricted resources on a web page to be requested from another domain.", icon: Lock },
  { term: "CSV", definition: "Comma-Separated Values. A simple file format used to store tabular data, such as spreadsheets or databases, in plain text.", icon: Database },
  { term: "DOM", definition: "Document Object Model. A programming interface for web documents that represents the page so that programs can change its structure, style, and content.", icon: Layers },
  { term: "Heuristics", definition: "Rule-of-thumb strategies or mental shortcuts used to find solutions to complex problems, often used in AI and pattern matching logic.", icon: Cpu },
  { term: "JSON", definition: "JavaScript Object Notation. A lightweight, language-independent data-interchange format that is easy for humans to read and machines to parse.", icon: Code },
  { term: "JWT", definition: "JSON Web Token. A compact, URL-safe means of representing claims to be transferred between two parties, often used for authentication.", icon: ShieldCheck },
  { term: "Lexical Analysis", definition: "The process of converting a sequence of characters into a sequence of tokens, the first step in parsing data manifests.", icon: Terminal },
  { term: "Manifest", definition: "A file containing metadata for a group of accompanying files that are part of a coherent unit or system architecture.", icon: Layers },
  { term: "Minification", definition: "The process of removing unnecessary characters (like whitespace and comments) from source code or data to reduce file size and latency.", icon: Zap },
  { term: "OG Tags", definition: "Open Graph Tags. Snippets of code that control how URLs are displayed when shared on social media platforms like Facebook and LinkedIn.", icon: Globe },
  { term: "Regex", definition: "Regular Expression. A sequence of characters that forms a search pattern, used for string matching and advanced text manipulation.", icon: Code },
  { term: "RFC 4648", definition: "The standard specification for Base64 and other data encoding schemes used for secure data transmission.", icon: ShieldCheck },
  { term: "SHA-256", definition: "Secure Hash Algorithm 256-bit. A cryptographic hash function that produces a unique 64-character hexadecimal digest.", icon: Lock },
  { term: "Sitemap", definition: "An XML file that lists URLs for a site along with additional metadata so that search engines can more intelligently crawl the site.", icon: Globe },
  { term: "SSO", definition: "Single Sign-On. An authentication scheme that allows a user to log in with a single ID to any of several related, independent software systems.", icon: Lock },
  { term: "Technical SEO", definition: "The optimization of your website's server and frontend infrastructure to help search engine spiders crawl and index your site more effectively.", icon: Search },
  { term: "Unix Timestamp", definition: "The number of seconds that have elapsed since January 1, 1970 (the Unix Epoch), used as a universal time manifest.", icon: Terminal },
  { term: "UUID", definition: "Universally Unique Identifier. A 128-bit label used for identification in computer systems without requiring significant central coordination.", icon: Database },
  { term: "V8 Engine", definition: "Google's open-source high-performance JavaScript and WebAssembly engine, written in C++ and used in Chrome and Node.js.", icon: Cpu },
  { term: "XSS", definition: "Cross-Site Scripting. A type of security vulnerability where an attacker injects malicious scripts into content from otherwise trusted websites.", icon: ShieldCheck }
];

export function Glossary() {
  useSeo("Developer & Career Glossary - Tech Terms Defined - QuickDevToolsHub", "A comprehensive glossary of technical terms for developers, recruiters, and career seekers. Understand the protocols of the modern web and job market.");

  const [searchTerm, setSearchTerm] = useState("");

  const filteredTerms = glossaryTerms.filter(t => 
    t.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 space-y-24">
      {/* Hero Header */}
      <section className="text-center space-y-8 animate-in fade-in slide-in-from-top-4 duration-1000">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-500 text-[10px] uppercase font-black tracking-widest italic animate-pulse">
           <Book className="h-4 w-4" /> Technical Manifest & Glossary
        </div>
        <h1 className="text-5xl md:text-8xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic leading-none">
          Developer <span className="text-indigo-500">Lexicon</span>
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto text-lg md:text-xl font-medium leading-relaxed italic border-l-4 border-indigo-500/20 pl-8 text-left md:text-center">
          Demystifying the technical and strategic labels of the 2026 engineering ecosystem. A comprehensive node of knowledge for modern builders.
        </p>
      </section>

      {/* Search Section */}
      <section className="max-w-3xl mx-auto relative group">
         <div className="absolute inset-0 bg-indigo-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity rounded-full pointer-events-none" />
         <div className="relative flex items-center">
            <Search className="absolute left-6 h-6 w-6 text-zinc-500 italic" />
            <input 
               type="text" 
               placeholder="Search Terminology Node..."
               className="w-full h-20 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-[2.5rem] pl-16 pr-8 text-lg font-black text-zinc-900 dark:text-white outline-none focus:ring-8 focus:ring-indigo-500/5 transition-all italic shadow-2xl placeholder:text-zinc-400"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
      </section>

      {/* Glossary Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
         {filteredTerms.map((t) => (
            <div key={t.term} className="p-10 bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-[3rem] shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-700 group hover:-translate-y-2 border-b-4 border-b-transparent hover:border-b-indigo-500">
               <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter italic transition-colors group-hover:text-indigo-500">{t.term}</h3>
                  <div className="h-10 w-10 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-indigo-500 transition-colors">
                     <t.icon className="h-5 w-5" />
                  </div>
               </div>
               <p className="text-sm text-zinc-500 dark:text-zinc-500 leading-relaxed font-medium italic border-l-2 border-zinc-100 dark:border-zinc-900 pl-4">{t.definition}</p>
               <div className="mt-8 pt-6 border-t border-zinc-50 dark:border-zinc-900 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest italic">Node Authority: High</span>
                  <div className="h-1.5 w-12 bg-indigo-500 rounded-full" />
               </div>
            </div>
         ))}
      </div>

      {/* CTA Section */}
      <section className="bg-zinc-950 rounded-[4rem] p-16 border border-zinc-800 text-center relative overflow-hidden group">
         <div className="absolute inset-0 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
         <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter italic relative z-10 leading-tight">Can't find a Term?</h2>
         <p className="text-zinc-400 max-w-2xl mx-auto font-medium leading-loose italic relative z-10 mt-6">
            Our manifest is updated weekly. Use our <span className="text-indigo-500">Entity Tool</span> to explore more deep-technical terminology clusters.
         </p>
      </section>
    </div>
  );
}
