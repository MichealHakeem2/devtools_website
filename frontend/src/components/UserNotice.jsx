import { useState, useEffect } from 'react';
import { ShieldCheck, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function UserNotice() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[200] p-6 md:p-8 animate-in slide-in-from-bottom-full duration-700">
      <div className="max-w-4xl mx-auto bg-zinc-950 border border-zinc-800 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-12 shadow-2xl shadow-indigo-500/10 backdrop-blur-3xl flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-500/5 blur-[120px] pointer-events-none" />
        
        <div className="h-16 w-16 md:h-20 md:w-20 rounded-3xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg">
          <ShieldCheck className="h-8 w-8 text-indigo-500" />
        </div>

        <div className="space-y-3 text-center md:text-left flex-1 relative z-10">
          <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tighter italic">Privacy & Cookie Protocol</h3>
          <p className="text-[11px] md:text-xs text-zinc-500 font-medium leading-relaxed italic max-w-xl">
            QuickDevToolsHub leverages localized manifests and secure browser contexts. We use anonymous performance cookies to optimize your experience. By continuing, you agree to our <Link to="/privacy" className="text-indigo-500 underline underline-offset-4 decoration-indigo-500/30">Privacy Manifest</Link>.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto relative z-10">
          <button 
            onClick={decline}
            className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 text-zinc-500 font-black text-[10px] uppercase tracking-widest italic rounded-2xl transition-all active:scale-95 border border-zinc-800"
          >
            Decline
          </button>
          <button 
            onClick={accept}
            className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[10px] uppercase tracking-widest italic rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-600/20 active:scale-95"
          >
            Accept Protocol <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <button 
          onClick={decline}
          className="absolute top-6 right-6 p-2 text-zinc-600 hover:text-white transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
