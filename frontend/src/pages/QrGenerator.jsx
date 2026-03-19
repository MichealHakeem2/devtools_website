import { useState, useRef } from "react";
import { useSeo } from "../hooks/useSeo";
import { QRCodeCanvas } from "qrcode.react";
import { QrCode, Download, AlertCircle, Sparkles } from "lucide-react";

export function QrGenerator() {
  useSeo("Free Online QR Code Generator - QuickDevToolsHub", "Generate high-quality QR codes for URLs, text, and business cards instantly. Free, secure, and customizable QR code generator for developers.");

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
    <div className="max-w-5xl mx-auto space-y-10 py-6 px-4">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <QrCode className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">QR Code Generator</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Instantly transform any URL or text into a scanable QR code. Fully customizable colors and sizing. High-quality PNG downloads available.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8 bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-3xl p-8 md:p-10 shadow-xl transition-colors duration-300">
           <div className="space-y-4">
              <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest px-1">QR Content (URL or Text)</label>
              <textarea
                className="w-full h-32 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 font-mono text-sm text-zinc-100 light:text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner"
                placeholder="https://example.com"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
           </div>

           <div className="grid sm:grid-cols-2 gap-8 pt-4">
              <div className="space-y-4">
                 <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest px-1">Foreground Color</label>
                 <div className="flex gap-4">
                    <input type="color" value={fgColor} onChange={(e) => setFgColor(e.target.value)} className="h-12 w-12 rounded cursor-pointer bg-transparent border-none outline-none"/>
                    <input type="text" value={fgColor} onChange={(e) => setFgColor(e.target.value.toUpperCase())} className="flex-1 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl px-4 text-zinc-100 light:text-zinc-900 font-mono shadow-inner"/>
                 </div>
              </div>
              <div className="space-y-4">
                 <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest px-1">Background Color</label>
                 <div className="flex gap-4">
                    <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-12 w-12 rounded cursor-pointer bg-transparent border-none outline-none"/>
                    <input type="text" value={bgColor} onChange={(e) => setBgColor(e.target.value.toUpperCase())} className="flex-1 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl px-4 text-zinc-100 light:text-zinc-900 font-mono shadow-inner"/>
                 </div>
              </div>
           </div>

           <div className="space-y-4 pt-4">
                <label className="text-sm font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest px-1">QR Size ({size}px)</label>
                <input
                    type="range" min="128" max="512" step="64"
                    className="w-full accent-indigo-500"
                    value={size}
                    onChange={(e) => setSize(parseInt(e.target.value))}
                />
           </div>
        </div>

        <div className="space-y-8 flex flex-col items-center">
            <div className="p-8 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-3xl shadow-xl transition-colors duration-300" ref={qrRef}>
                <QRCodeCanvas 
                    value={input || " "}
                    size={size}
                    bgColor={bgColor}
                    fgColor={fgColor}
                    level="H"
                    includeMargin={true}
                />
            </div>

            <button
                onClick={handleDownload}
                disabled={!input}
                className="w-full inline-flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold py-5 rounded-2xl transition-all shadow-lg hover:shadow-indigo-500/20 active:scale-95"
            >
                <Download className="h-5 w-5" /> Download QR Code (PNG)
            </button>
        </div>
      </div>

      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900 italic">How to use the QR Generator</h2>
          <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">
            Enter your <strong>website URL</strong>, contact information, or any plain text into the content box. The QR code updates dynamically as you type. Customize the colors to match your brand's aesthetic. Once satisfied, use the download button to save a high-resolution PNG file ready for print or web usage.
          </p>
        </section>
      </div>
    </div>
  );
}
