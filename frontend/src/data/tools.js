import { 
  Braces, ShieldEllipsis, Hash, Binary, Eraser, Link as LinkIcon, Sparkles, Code2, 
  FileText, ShieldCheck, Palette, FileCode, ShieldAlert, QrCode, Database, Clock, Dice5,
  UserCheck, FileSearch, Wand2, Search, MousePointer2, Globe, Layers, LayoutTemplate,
  Gauge, ScanSearch, UserPlus
} from "lucide-react";

export const toolCategories = [
  {
    name: "Career & AI",
    links: [
      { name: "Free Resume ATS Checker Online", to: "/resume-ats-checker", icon: UserCheck, description: "Check your resume ATS compatibility score instantly." },
      { name: "AI CV Analyzer & Auditor", to: "/cv-analyzer", icon: FileSearch, description: "Analyze your CV and get improvement suggestions." },
      { name: "Free Cover Letter Generator Tool", to: "/cover-letter-generator", icon: Wand2, description: "Generate matching cover letters for any job role." },
      { name: "Job Matcher & Skills Auditor", to: "/job-matcher", icon: ScanSearch, description: "Match your CV against any job description." },
      { name: "LinkedIn Bio & Headline Generator", to: "/linkedin-bio-generator", icon: UserPlus, description: "Craft high-converting LinkedIn headlines and bios." },
      { name: "AI Image Prompt Generator Tool", to: "/ai-prompt-generator", icon: Sparkles, description: "Craft high-quality prompts for Midjourney and DALL-E." },
    ]
  },
  {
    name: "Text & Data",
    links: [
      { name: "JSON Formatter & Validator Online", to: "/json-formatter", icon: Braces, description: "Format, prettify and validate JSON code." },
      { name: "Base64 Encode Decode Online Free", to: "/base64-converter", icon: Binary, description: "Encode and decode Base64 data strings." },
      { name: "Text Cleaner & Formatter Pro", to: "/text-cleaner", icon: Eraser, description: "Remove white spaces and clean up raw text." },
      { name: "URL Encoder & Decoder Tool", to: "/url-encoder", icon: LinkIcon, description: "Safely encode and decode URL parameters." },
      { name: "Text Diff Check & Comparison", to: "/text-diff", icon: Layers, description: "Compare two texts and highlight differences." },
    ]
  },
  {
    name: "Security",
    links: [
      { name: "Secure Password Generator Tool", to: "/password-generator", icon: ShieldEllipsis, description: "Generate secure and random passwords." },
      { name: "UUID Generator v4 Online Free", to: "/uuid-generator", icon: Hash, description: "Generate unique v4 identifiers instantly." },
      { name: "JWT Decoder & Token Inspector", to: "/jwt-decoder", icon: ShieldCheck, description: "Inspect and decode JSON Web Tokens safely." },
      { name: "SHA256 Hash Generator Online", to: "/sha256-hasher", icon: Hash, description: "Generate SHA-256 cryptographic hashes." },
      { name: "Bcrypt Hash & Verify Tool", to: "/bcrypt-tool", icon: ShieldAlert, description: "Hash and verify passwords using Bcrypt." },
    ]
  },
  {
    name: "Web & Design",
    links: [
      { name: "HTML to JSX Converter for React", to: "/html-to-jsx", icon: Code2, description: "Convert raw HTML code to React JSX format." },
      { name: "CSS Converter & Formatter Pro", to: "/css-converter", icon: Palette, description: "Convert CSS units and colors instantly." },
      { name: "Color Contrast Checker (A11Y)", to: "/color-contrast", icon: Palette, description: "Check color contrast for accessibility (WCAG)." },
      { name: "CSS Gradient Generator Tool", to: "/css-gradient-generator", icon: Palette, description: "Create beautiful CSS gradients visually." },
      { name: "Glassmorphism CSS Generator", to: "/glassmorphism-generator", icon: Layers, description: "Generate modern glassmorphism CSS effects." },
    ]
  },
  {
    name: "SEO & Growth",
    links: [
      { name: "Keyword Density Analyzer Tool", to: "/keyword-density", icon: Search, description: "Analyze keyword frequency and SEO density." },
      { name: "Meta Tag Generator for SEO", to: "/meta-tag-generator", icon: Globe, description: "Generate optimized meta tags for social media." },
      { name: "XML Sitemap Generator Online", to: "/sitemap-generator", icon: LayoutTemplate, description: "Generate XML sitemaps for Google Search Console." },
      { name: "Robots.txt Generator for SEO", to: "/robots-txt-generator", icon: Gauge, description: "Create robots.txt files for search engines." },
    ]
  },
  {
    name: "API & DevOps",
    links: [
      { name: "SQL Formatter & Beautifier Tool", to: "/sql-formatter", icon: Database, description: "Format and prettify complex SQL queries." },
      { name: "JSON to YAML Converter Online", to: "/json-to-yaml", icon: FileCode, description: "Convert JSON data to YAML format." },
      { name: "Regex Tester & Visualizer", to: "/regex-tester", icon: MousePointer2, description: "Test and visualize regular expressions." },
    ]
  }
];
