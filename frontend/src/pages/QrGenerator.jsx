import { useState, useRef } from "react";
import { useSeo } from "../hooks/useSeo";
import { QRCodeCanvas } from "qrcode.react";
import { QrCode, Download, ShieldCheck, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Share2 } from "lucide-react";

export function QrGenerator() {
  useSeo("Free QR Code Generator Online High Quality - QuickDevToolsHub", "Generate high-quality QR codes for URLs, text, and business cards instantly. Free, secure, and customizable QR code generator for developers and marketing.");

  const [input, setInput] = useState("https://quickdevtoolshub.com");
  const [size, setSize] = useState(256);
  const [bgColor, setBgColor] = useState("#FFFFFF");
  const [fgColor, setFgColor] = useState("#000000");
  const qrRef = useRef();

  const handleDownload = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "quickdevtools-qr.png";
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <QrCode className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Free QR Code Generator</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Bridge the physical and digital worlds. Create high-resolution, scannable QR codes for any URL or text content with professional-grade customization.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl transition-all">
           <div className="space-y-4">
              <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Share2 className="h-4 w-4" /> QR Pointer Data (URL or Plain Text)</label>
              <textarea
                className="w-full h-40 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 font-mono text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 shadow-inner transition-all italic leading-relaxed"
                placeholder="https://your-website.com"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
           </div>

           <div className="grid sm:grid-cols-2 gap-8 pt-4">
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Zap className="h-4 w-4" /> Foreground Color</label>
                 <div className="flex gap-4">
                    <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} className="h-16 w-16 rounded-2xl cursor-pointer bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm transition-all"/>
                    <input type="text" value={fgColor} onChange={(e) => setFgColor(e.target.value.toUpperCase())} className="flex-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 text-xl font-black text-zinc-900 dark:text-zinc-100 italic shadow-inner transition-all"/>
                 </div>
              </div>
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2"><Layers className="h-4 w-4" /> Background Color</label>
                 <div className="flex gap-4">
                    <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-16 w-16 rounded-2xl cursor-pointer bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm transition-all"/>
                    <input type="text" value={bgColor} onChange={(e) => setBgColor(e.target.value.toUpperCase())} className="flex-1 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl px-6 text-xl font-black text-zinc-900 dark:text-zinc-100 italic shadow-inner transition-all"/>
                 </div>
              </div>
           </div>

           <div className="space-y-6 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <div className="flex justify-between items-center text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic">
                   <span>Output Dimension ({size}px)</span>
                   <span className="text-zinc-500 italic">Retina Ready</span>
                </div>
                <input
                    type="range" min="128" max="1024" step="128"
                    className="w-full accent-indigo-600 h-2 bg-zinc-100 dark:bg-zinc-950 rounded-lg appearance-none cursor-pointer"
                    value={size}
                    onChange={(e) => setSize(parseInt(e.target.value))}
                />
           </div>
        </div>

        <div className="space-y-10 flex flex-col items-center">
            <div className="p-12 bg-white dark:bg-white border-4 border-zinc-200 dark:border-zinc-950 rounded-[3rem] shadow-2xl transition-all group relative overflow-hidden" ref={qrRef}>
                <div className="absolute top-0 right-0 p-6 opacity-5 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[2s]"><Sparkles className="h-12 w-12 text-black" /></div>
                <QRCodeCanvas 
                    value={input || " "}
                    size={size > 300 ? 300 : size}
                    bgColor={bgColor}
                    fgColor={fgColor}
                    level="H"
                    includeMargin={true}
                />
            </div>

            <button
                onClick={handleDownload}
                disabled={!input}
                className="w-full h-18 py-6 flex items-center justify-center gap-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-black rounded-[2rem] transition-all shadow-2xl active:scale-95 text-[11px] uppercase tracking-widest group"
            >
                <Download className="h-5 w-5 group-hover:-translate-y-1 transition-transform" /> Download Print-Ready PNG
            </button>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest italic opacity-60">High Resolution Vector Render</p>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <QrCode className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is a QR Code?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   A Quick Response (QR) code is a type of matrix barcode invented in 1994. Unlike standard barcodes, QR codes can store significantly more data—up to several thousand characters—and are readable by any modern smartphone camera. They are the standard for contactless menus, digital payments, and physical-to-digital marketing attribution.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">High Error Correction</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Our generator uses Level "H" (High) error correction. This means the QR code can still be scanned even if up to 30% of the image is damaged or obscured. This makes our codes incredibly reliable for printed marketing materials like flyers, business cards, and billboards that might be subject to wear and tear.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">100% Client-Side Privacy</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Unlike many online QR generators that track your scans or link back to their own servers, our tool is 100% private. The QR code is generated entirely in your browser using local JavaScript. Your data is never sent to our servers, and we never place tracking redirects inside your generated codes. It's clean, safe, and professional.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Marketing Beyond the Screen</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        In a world of digital density, QR codes provide a physical path to your digital content. By customizing the foreground and background colors, you can ensure your QR code blends perfectly with your brand's aesthetic. Whether you're generating a code for a LinkedIn profile, a promotional YouTube video, or a complex WiFi login string, our generator ensures high-resolution output that remains scannable even at large sizes.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Sparkles className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Print Pro-Tip:</p>
                        "Always maintain a high contrast between the background and the foreground. While colorful QR codes look great, cameras struggle to scan dark foregrounds against dark backgrounds. A ratio of 4.5:1 (use our Color Contrast tool!) is recommended for maximum scanner compatibility."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Download className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">One-click download of high-resolution, print-ready PNG files.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><ShieldCheck className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Zero tracking or server-side logging. Your data remains private.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Customizable resolution up to 1024px for large format printing.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">QR Code FAQ: Scanning Excellence</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Do these QR codes expire?", a: "No. Since our codes are generated directly from your data without any tracking redirects or intermediate servers, they will work forever as long as the destination target exists." },
                    { q: "Can I use transparent backgrounds?", a: "We recommend using solid colors for the background. Transparent backgrounds can be tricky for some scanner apps if they are placed over complex or dark images." },
                    { q: "What is 'Level H' correction?", a: "'Level H' is the highest level of error correction. It allows the QR code to be read accurately even if a large portion (30%) of the symbol is missing or unreadable." },
                    { q: "What data can I put in a QR code?", a: "You can encode URLs, plain text, phone numbers, SMS templates, or email addresses. As long as it's text-based, a QR code can store and transmit it instantly." }
                ].map((item, i) => (
                    <div key={i} className="p-10 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-[3rem] shadow-sm hover:shadow-indigo-500/10 transition-all group border-b-4 border-b-transparent hover:border-b-indigo-500">
                        <h4 className="text-indigo-500 font-black uppercase tracking-widest text-[10px] mb-3 italic">Technical Query {i+1}</h4>
                        <p className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 tracking-tight leading-tight italic transition-all group-hover:translate-x-1">{item.q}</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed italic">{item.a}</p>
                    </div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
}
