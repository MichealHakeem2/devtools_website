import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./layouts/AppLayout";
import { Home } from "./pages/Home";
import { ResumeChecker } from "./pages/ResumeChecker";
import { CvAnalyzer } from "./pages/CvAnalyzer";
import { CoverLetterGen } from "./pages/CoverLetterGen";
import { JsonFormatter } from "./pages/JsonFormatter";
import { PasswordGenerator } from "./pages/PasswordGenerator";
import { UuidGenerator } from "./pages/UuidGenerator";
import { Base64Tool } from "./pages/Base64Tool";
import { TextCleaner } from "./pages/TextCleaner";
import { UrlEncoder } from "./pages/UrlEncoder";
import { CssConverter } from "./pages/CssConverter";
import { AiPromptGen } from "./pages/AiPromptGen";
import { HtmlToJsx } from "./pages/HtmlToJsx";
import { MarkdownToHtml } from "./pages/MarkdownToHtml";
import { JwtDecoder } from "./pages/JwtDecoder";
import { Sha256Hasher } from "./pages/Sha256Hasher";
import { ColorContrast } from "./pages/ColorContrast";
import { JsonToYaml } from "./pages/JsonToYaml";
import { BcryptTool } from "./pages/BcryptTool";
import { EntityTool } from "./pages/EntityTool";
import { QrGenerator } from "./pages/QrGenerator";
import { UnixConverter } from "./pages/UnixConverter";
import { SqlFormatter } from "./pages/SqlFormatter";
import { RandomJson } from "./pages/RandomJson";
import { KeywordDensity } from "./pages/KeywordDensity";
import { MetaTagGenerator } from "./pages/MetaTagGenerator";
import { RegexTester } from "./pages/RegexTester";
import { JobMatcher } from "./pages/JobMatcher";
import { LinkedinBioGenerator } from "./pages/LinkedinBioGenerator";
import { TextDiff } from "./pages/TextDiff";
import { CssGradientGenerator } from "./pages/CssGradientGenerator";
import { GlassmorphismGenerator } from "./pages/GlassmorphismGenerator";
import { SitemapGenerator } from "./pages/SitemapGenerator";
import { RobotsTxtGenerator } from "./pages/RobotsTxtGenerator";
import { ContactUs } from "./pages/ContactUs";
import { Documentation } from "./pages/Documentation";
import { About } from "./pages/About";
import { Disclaimer } from "./pages/Disclaimer";
import { CompliancePolicy } from "./pages/CompliancePolicy";
import { TermsOfService } from "./pages/TermsOfService";
import { Guides } from "./pages/Guides";
import { AtsOptimization } from "./pages/guides/AtsOptimization";
import { SecureDataHandling } from "./pages/guides/SecureDataHandling";
import { JsonBestPractices } from "./pages/guides/JsonBestPractices";
import { SeoForDevs } from "./pages/guides/SeoForDevs";
import { Glossary } from "./pages/Glossary";
import ViewReset from "./components/ViewReset";
import { UserNotice } from "./components/UserNotice";

export default function App() {
  return (
    <BrowserRouter>
      <ViewReset />
      <UserNotice />
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="documentation" element={<Documentation />} />
          <Route path="about" element={<About />} />
          <Route path="disclaimer" element={<Disclaimer />} />
          <Route path="privacy" element={<CompliancePolicy />} />
          <Route path="terms" element={<TermsOfService />} />
          <Route path="guides" element={<Guides />} />
          <Route path="guides/ats-optimization" element={<AtsOptimization />} />
          <Route path="guides/secure-data-handling" element={<SecureDataHandling />} />
          <Route path="guides/json-best-practices" element={<JsonBestPractices />} />
          <Route path="guides/seo" element={<SeoForDevs />} />
          <Route path="glossary" element={<Glossary />} />
          
          {/* SECURE CLEAN ROOT-LEVEL ROUTES - SEO OPTIMIZED */}
          <Route path="resume-ats-checker" element={<ResumeChecker />} />
          <Route path="cv-analyzer" element={<CvAnalyzer />} />
          <Route path="cover-letter-generator" element={<CoverLetterGen />} />
          <Route path="job-matcher" element={<JobMatcher />} />
          <Route path="linkedin-bio-generator" element={<LinkedinBioGenerator />} />
          <Route path="text-diff" element={<TextDiff />} />
          
          <Route path="json-formatter" element={<JsonFormatter />} />
          <Route path="password-generator" element={<PasswordGenerator />} />
          <Route path="uuid-generator" element={<UuidGenerator />} />
          <Route path="base64-converter" element={<Base64Tool />} />
          <Route path="text-cleaner" element={<TextCleaner />} />
          <Route path="url-encoder" element={<UrlEncoder />} />
          <Route path="css-converter" element={<CssConverter />} />
          <Route path="ai-prompt-generator" element={<AiPromptGen />} />
          <Route path="html-to-jsx" element={<HtmlToJsx />} />
          <Route path="markdown-to-html" element={<MarkdownToHtml />} />
          <Route path="jwt-decoder" element={<JwtDecoder />} />
          <Route path="sha256-hasher" element={<Sha256Hasher />} />
          <Route path="color-contrast" element={<ColorContrast />} />
          <Route path="json-to-yaml" element={<JsonToYaml />} />
          <Route path="bcrypt-tool" element={<BcryptTool />} />
          <Route path="entity-tool" element={<EntityTool />} />
          <Route path="qr-generator" element={<QrGenerator />} />
          <Route path="unix-converter" element={<UnixConverter />} />
          <Route path="sql-formatter" element={<SqlFormatter />} />
          <Route path="random-json" element={<RandomJson />} />
          <Route path="keyword-density" element={<KeywordDensity />} />
          <Route path="meta-tag-generator" element={<MetaTagGenerator />} />
          <Route path="regex-tester" element={<RegexTester />} />
          <Route path="css-gradient-generator" element={<CssGradientGenerator />} />
          <Route path="glassmorphism-generator" element={<GlassmorphismGenerator />} />
          <Route path="sitemap-generator" element={<SitemapGenerator />} />
          <Route path="robots-txt-generator" element={<RobotsTxtGenerator />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
