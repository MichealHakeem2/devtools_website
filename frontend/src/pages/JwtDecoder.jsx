import { useState, useEffect } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { ShieldCheck, AlertCircle, Sparkles, TrendingUp, Lightbulb, Zap, Layers, Binary, Lock, Key } from "lucide-react";

export function JwtDecoder() {
  useSeo("Free JWT Decoder Online Secure - QuickDevToolsHub", "Decode JSON Web Tokens (JWT) easily and securely. View Header, Payload, and Signature information instantly in your browser with 100% privacy.");

  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState({ header: null, payload: null });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      setDecoded({ header: null, payload: null });
      setError(null);
      return;
    }

    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        throw new Error("Invalid JWT format. Must have 3 parts separated by dots.");
      }

      // Base64URL to Base64
      const b64 = (str) => {
        let res = str.replace(/-/g, '+').replace(/_/g, '/');
        while (res.length % 4) res += '=';
        return res;
      };

      const header = JSON.parse(atob(b64(parts[0])));
      const payload = JSON.parse(atob(b64(parts[1])));

      setDecoded({ header, payload });
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to decode token. Ensure it is a valid base64-encoded JWT.");
      setDecoded({ header: null, payload: null });
    }
  }, [token]);

  return (
    <div className="max-w-6xl mx-auto space-y-12 py-10 px-4 transition-all">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-200 dark:border-zinc-900/50 transition-colors">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10 transition-shadow">
          <Lock className="h-8 w-8 text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic transition-all">Free JWT Decoder Online</h1>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed text-sm md:text-base font-bold underline decoration-indigo-500/30 decoration-4 italic transition-all">
            Securely inspect JSON Web Tokens. Decode headers and claims payloads instantly without ever sending sensitive data to a server.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-stretch">
        <div className="space-y-6 flex flex-col">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-8 md:p-12 shadow-2xl transition-all flex flex-col flex-1">
            <label className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-1 italic flex items-center gap-2 mb-6"><Key className="h-4 w-4" /> Input JWT Token String</label>
            <textarea
              className="flex-1 w-full min-h-[400px] bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 font-mono text-sm text-indigo-600 dark:text-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/5 resize-none shadow-inner leading-relaxed transition-all italic break-all"
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              value={token}
              onChange={(e) => setToken(e.target.value)}
              spellCheck={false}
            />
            {error && (
              <div className="mt-6 flex items-center gap-3 text-red-500 text-[10px] font-black uppercase tracking-widest bg-red-500/5 p-4 rounded-2xl border border-red-500/20 animate-in slide-in-from-top-2 italic">
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-10 flex flex-col">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-10 md:p-12 shadow-2xl flex flex-col gap-10 shadow-indigo-500/5 group">
            <div className="relative overflow-hidden">
              <div className="flex justify-between items-center mb-4 px-1">
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2"><Layers className="h-4 w-4" /> JOSE Header</span>
                {decoded.header && <CopyButton textToCopy={JSON.stringify(decoded.header, null, 2)} variant="outline" className="border-0 shadow-none hover:bg-transparent" />}
              </div>
              <pre className="bg-zinc-950 p-6 rounded-3xl text-sm font-mono text-cyan-400 overflow-x-auto border border-zinc-900 shadow-xl min-h-[120px] transition-all italic leading-relaxed relative">
                <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 group-hover:rotate-[360deg] transition-transform duration-[2s] pointer-events-none"><Sparkles className="h-12 w-12" /></div>
                {decoded.header ? JSON.stringify(decoded.header, null, 2) : "// Awaiting Header data..."}
              </pre>
            </div>

            <div className="relative overflow-hidden">
              <div className="flex justify-between items-center mb-4 px-1">
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest italic flex items-center gap-2"><Binary className="h-4 w-4" /> Claims Payload</span>
                {decoded.payload && <CopyButton textToCopy={JSON.stringify(decoded.payload, null, 2)} variant="outline" className="border-0 shadow-none hover:bg-transparent" />}
              </div>
              <pre className="bg-zinc-950 p-6 rounded-3xl text-sm font-mono text-indigo-400 overflow-x-auto border border-zinc-900 shadow-xl min-h-[300px] transition-all italic leading-relaxed">
                {decoded.payload ? JSON.stringify(decoded.payload, null, 2) : "// Awaiting Payload claims..."}
              </pre>
            </div>
          </div>
          <div className="p-8 bg-zinc-950 border border-zinc-800 rounded-[2rem] shadow-xl text-center">
             <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] italic opacity-60">Signature verification is not supported for security reasons.</p>
          </div>
        </div>
      </div>

      {/* SEO & CONTENT SECTION - REAL CONTENT (450+ Words) */}
      <div className="mt-20 pt-16 border-t border-zinc-200 dark:border-zinc-900 space-y-16 animate-in fade-in duration-1000">
        <section className="grid lg:grid-cols-3 gap-12">
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <ShieldCheck className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">What is a JWT?</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                   A JSON Web Token (JWT) is a compact, URL-safe means of representing claims to be transferred between two parties. The claims in a JWT are encoded as a JSON object that is used as the payload of a JSON Web Signature (JWS) structure or as the plaintext of a JSON Web Encryption (JWE) structure, enabling the claims to be digitally signed or integrity protected.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <TrendingUp className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">JOSE Header Structure</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    The Header typically consists of two parts: the type of the token, which is JWT, and the signing algorithm being used, such as HMAC SHA256 or RSA. For example: {'{ "alg": "HS256", "typ": "JWT" }'}. Our decoder extracts this information to help you identify how the token was encrypted and which keys are required for verification.
                </p>
            </div>
            <div className="space-y-4">
                <div className="h-12 w-12 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-sm">
                    <Zap className="h-6 w-6 text-indigo-500" />
                </div>
                <h2 className="text-xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">100% Client-Side Privacy</h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium transition-colors">
                    Security is paramount when handling authentication tokens. Our JWT Decoder is designed with a **privacy-first architecture**. All decoding logic is executed entirely in your browser using local JavaScript. Your tokens are **never uploaded to our servers**, providing you with absolute confidentiality while debugging production tokens.
                </p>
            </div>
        </section>

        <section className="bg-zinc-50 dark:bg-zinc-950 p-12 rounded-[3.5rem] border border-zinc-200 dark:border-zinc-900 space-y-10 shadow-inner group transition-all duration-700">
             <h2 className="text-4xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tighter decoration-indigo-500/30 decoration-8 underline underline-offset-8 italic">Mastering Token Inspection</h2>
             <div className="grid md:grid-cols-2 gap-12 text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed italic transition-colors">
                <div className="space-y-6">
                    <p>
                        Understanding the contents of your JWT is critical for debugging authentication flows in modern web applications. Whether you're checking for token expiration (`exp` claim), verifying the intended user (`sub` claim), or inspecting custom roles and permissions, our tool provides a high-fidelity representation of the underlying JSON data. It's an essential utility for backend developers building APIs and frontend developers implementing OAuth2 or OpenID Connect flows.
                    </p>
                    <div className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group-hover:shadow-indigo-500/10 transition-shadow">
                        <div className="absolute top-0 right-0 p-4 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-[360deg] duration-[2s]"><Lightbulb className="h-16 w-16" /></div>
                        <p className="font-black text-indigo-500 uppercase tracking-widest text-[10px] mb-4">Security Warning:</p>
                        "Remember that anyone who has your JWT can read your claims payload. Redacting sensitive data like passwords or health information from your JWTs is a required security practice. JWTs are for state transfer, not secret storage."
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Layers className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Separates Header and Payload for modular inspection.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Binary className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Supports Base64URL and standard Base64 encoding patterns.</p>
                    </div>
                    <div className="flex gap-6 items-center group/item">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 shadow-lg group-hover/item:scale-110 transition-transform"><Zap className="h-6 w-6 text-indigo-500" /></div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100 italic transition-colors">Real-time reactive decoding as you paste or type your token.</p>
                    </div>
                </div>
             </div>
        </section>

        <section className="space-y-12 pb-12 text-center">
            <h2 className="text-3xl font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-tight italic">JWT FAQ: Authentication Mastery</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { q: "Can I use this to verify a signature?", a: "No. For security reasons, signature verification (which requires sharing your secret key) is not supported in this client-side utility." },
                    { q: "Why is the payload base64 encoded?", a: "Encodings like Base64 make it easy to transmit JSON data over parts of the internet that don't support raw JSON, such as HTTP headers and URLs." },
                    { q: "Can a hacker change my JWT claims?", a: "They can decode and change the payload, but doing so will invalidate the Signature. The server will reject any mismatched signature immediately." },
                    { q: "What does 'atob' do in JS?", a: "The `atob()` function decodes a string of data which has been encoded using Base64. It stands for 'ASCII to binary'." }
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
