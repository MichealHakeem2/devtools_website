import { 
  Braces, ShieldEllipsis, Hash, Binary, Eraser, Link as LinkIcon, Ruler, Sparkles, Code2, 
  FileText, ShieldCheck, Palette, FileCode, ShieldAlert, QrCode, Database, Clock, Dice5,
  UserCheck, FileSearch, Wand2, Search, BarChart3, LayoutTemplate, Smartphone, Gauge,
  MousePointer2, Layers, Monitor, ScanSearch, FileCheck, Globe
} from "lucide-react";

export const toolCategories = [
  {
    name: "Career & AI",
    links: [
      { name: "Resume ATS Check", to: "/tools/resume-ats-checker", icon: UserCheck, description: "Check your resume ATS compatibility score instantly." },
      { name: "CV Analyzer", to: "/tools/cv-analyzer", icon: FileSearch, description: "Analyze your CV and get improvement suggestions." },
      { name: "Cover Letter Gen", to: "/tools/cover-letter-generator", icon: Wand2, description: "Generate matching cover letters for any job role." },
      { name: "JD Matcher", to: "/tools/job-matcher", icon: ScanSearch, description: "Match your CV against any job description." },
      { name: "LinkedIn Bio", to: "/tools/linkedin-bio-generator", icon: Sparkles, description: "Craft high-converting LinkedIn headlines and bios." },
    ]
  },
  {
    name: "Text & Data",
    links: [
      { name: "JSON Formatter", to: "/tools/json-formatter", icon: Braces, description: "Format, prettify and validate JSON code." },
      { name: "Base64 Tool", to: "/tools/base64-converter", icon: Binary, description: "Encode and decode Base64 data strings." },
      { name: "Text Cleaner", to: "/tools/text-cleaner", icon: Eraser, description: "Remove white spaces and clean up raw text." },
      { name: "URL Encoder", to: "/tools/url-encoder", icon: LinkIcon, description: "Safely encode and decode URL parameters." },
      { name: "MD to HTML", to: "/tools/markdown-to-html", icon: FileText, description: "Convert Markdown syntax to HTML code." },
      { name: "HTML Entity", to: "/tools/entity-tool", icon: Code2, description: "Encode/Decode HTML entities and characters." },
      { name: "Text Diff Check", to: "/tools/text-diff", icon: Layers, description: "Compare two texts and highlight differences." },
    ]
  },
  {
    name: "Security",
    links: [
      { name: "Password Gen", to: "/tools/password-generator", icon: ShieldEllipsis, description: "Generate secure and random passwords." },
      { name: "UUID Generator", to: "/tools/uuid-generator", icon: Hash, description: "Generate unique v4 identifiers instantly." },
      { name: "JWT Decoder", to: "/tools/jwt-decoder", icon: ShieldCheck, description: "Inspect and decode JSON Web Tokens safely." },
      { name: "SHA256 Hasher", to: "/tools/sha256-hasher", icon: Hash, description: "Generate SHA-256 cryptographic hashes." },
      { name: "Bcrypt Tool", to: "/tools/bcrypt-tool", icon: ShieldAlert, description: "Hash and verify passwords using Bcrypt." },
    ]
  },
  {
    name: "Web & Design",
    links: [
      { name: "CSS Gradient", to: "/tools/css-gradient-generator", icon: Palette, description: "Create beautiful CSS gradients visually." },
      { name: "HTML to JSX", to: "/tools/html-to-jsx", icon: Code2, description: "Convert raw HTML code to React JSX format." },
      { name: "Contrast Check", to: "/tools/color-contrast", icon: Palette, description: "Check color contrast for accessibility (WCAG)." },
      { name: "QR Generator", to: "/tools/qr-generator", icon: QrCode, description: "Create customized QR codes for any URL." },
      { name: "Glassmorphism", to: "/tools/glassmorphism-generator", icon: Layers, description: "Generate modern glassmorphism CSS effects." },
    ]
  },
  {
    name: "SEO & Growth",
    links: [
      { name: "Keyword Density", to: "/tools/keyword-density", icon: Search, description: "Analyze keyword frequency and SEO density." },
      { name: "Meta Tag Gen", to: "/tools/meta-tag-generator", icon: Globe, description: "Generate optimized meta tags for social media." },
      { name: "Sitemap Gen", to: "/tools/sitemap-generator", icon: LayoutTemplate, description: "Generate XML sitemaps for Google Search Console." },
      { name: "Robots.txt Gen", to: "/tools/robots-txt-generator", icon: Gauge, description: "Create robots.txt files for search engines." },
    ]
  },
  {
    name: "API & DevOps",
    links: [
      { name: "SQL Formatter", to: "/tools/sql-formatter", icon: Database, description: "Format and prettify complex SQL queries." },
      { name: "JSON to YAML", to: "/tools/json-to-yaml", icon: FileCode, description: "Convert JSON data to YAML format." },
      { name: "Unix Converter", to: "/tools/unix-converter", icon: Clock, description: "Convert Unix timestamps to readable dates." },
      { name: "Random JSON", to: "/tools/random-json", icon: Dice5, description: "Generate random JSON data for API testing." },
      { name: "Regex Tester", to: "/tools/regex-tester", icon: MousePointer2, description: "Test and visualize regular expressions." },
    ]
  }
];

