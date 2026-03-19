import { useState, useEffect } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { ShieldCheck, AlertCircle } from "lucide-react";

export function JwtDecoder() {
  useSeo("Online JWT Decoder - QuickDevToolsHub", "Decode JSON Web Tokens (JWT) easily and securely. View Header, Payload, and Signature information instantly in your browser.");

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

      const header = JSON.parse(atob(parts[0]));
      const payload = JSON.parse(atob(parts[1]));

      setDecoded({ header, payload });
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to decode token. Ensure it is a valid base64-encoded JWT.");
      setDecoded({ header: null, payload: null });
    }
  }, [token]);

  return (
    <div className="max-w-5xl mx-auto space-y-10 py-6">
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 pb-6 border-b border-zinc-900/50 light:border-zinc-200 transition-colors duration-300">
        <div className="h-16 w-16 flex-shrink-0 rounded-2xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <ShieldCheck className="h-8 w-8 text-indigo-400" />
        </div>
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-100 light:text-zinc-900">JWT Decoder</h1>
          <p className="text-zinc-400 light:text-zinc-600 max-w-2xl leading-relaxed text-sm md:text-base">
            Instantly decode JSON Web Tokens. Inspect the header and claims payload securely. Note: Verification of the signature is not performed here for security reasons.
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 shadow-xl transition-colors duration-300">
            <label className="block text-sm font-semibold text-zinc-200 light:text-zinc-800 mb-4">Paste JWT Token</label>
            <textarea
              className="w-full h-80 bg-zinc-950 light:bg-white border border-zinc-800 light:border-zinc-200 rounded-xl p-5 font-mono text-xs text-zinc-300 light:text-zinc-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 resize-none shadow-inner transition-all"
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              value={token}
              onChange={(e) => setToken(e.target.value)}
              spellCheck={false}
            />
          </div>
          
          {error && (
            <div className="flex items-center gap-2 text-red-400 text-sm font-medium bg-red-400/10 p-4 rounded-lg border border-red-500/20 animate-in fade-in">
              <AlertCircle className="h-5 w-5" />
              {error}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-zinc-900 light:bg-zinc-50 border border-zinc-800 light:border-zinc-200 rounded-2xl p-6 shadow-xl space-y-6 transition-colors duration-300">
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Header</span>
                <CopyButton textToCopy={JSON.stringify(decoded.header, null, 2)} variant="icon" />
              </div>
              <pre className="bg-zinc-950 light:bg-zinc-100 p-4 rounded-xl text-xs font-mono text-cyan-400 light:text-cyan-700 overflow-x-auto border border-zinc-800 light:border-zinc-200 shadow-inner min-h-[100px] transition-colors duration-300">
                {decoded.header ? JSON.stringify(decoded.header, null, 2) : "// Header data..."}
              </pre>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-zinc-500 light:text-zinc-400 uppercase tracking-widest">Payload (Claims)</span>
                <CopyButton textToCopy={JSON.stringify(decoded.payload, null, 2)} variant="icon" />
              </div>
              <pre className="bg-zinc-950 light:bg-zinc-100 p-4 rounded-xl text-xs font-mono text-indigo-400 light:text-indigo-700 overflow-x-auto border border-zinc-800 light:border-zinc-200 shadow-inner min-h-[200px] transition-colors duration-300">
                {decoded.payload ? JSON.stringify(decoded.payload, null, 2) : "// Payload data..."}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 light:border-zinc-200 space-y-12 transition-colors duration-300">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">Understanding JSON Web Tokens (JWT)</h2>
          <p className="text-zinc-400 light:text-zinc-600 text-sm leading-relaxed">
            A JWT is composed of three parts: a <strong>Header</strong>, a <strong>Payload</strong>, and a <strong>Signature</strong>. These are base64-url encoded and separated by dots. Decoding a JWT allows you to read the claims (user data, expiration, issuer) without needing the secret key, though you cannot verify if the token was tampered with unless you check the signature separately.
          </p>
        </section>

        <section className="bg-zinc-950 light:bg-zinc-50 p-8 rounded-2xl border border-zinc-900 light:border-zinc-200 transition-colors duration-300">
            <h3 className="text-xl font-bold text-zinc-100 light:text-zinc-800 mb-6">Security & Privacy Notice</h3>
            <p className="text-zinc-400 light:text-zinc-600 text-sm">
                Safety first: This tool <strong>does not send your token to any server</strong>. The decoding logic runs purely in your local browser instance. While we make it easy to inspect tokens, never paste production secrets or tokens containing extremely sensitive personal data into any online tool unless you trust the source completely.
            </p>
        </section>

        <section className="space-y-6">
            <h2 className="text-2xl font-bold text-zinc-100 light:text-zinc-900">FAQ: Online JWT Debugging</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h4 className="font-semibold text-zinc-200 light:text-zinc-800">Can I edit the JWT payload?</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-xs mt-2">Currently, this tool is for <strong>decoding and inspection</strong>. Editing the payload would invalidate the signature, requiring you to re-sign the token with your private key or secret.</p>
                </div>
                <div>
                    <h4 className="font-semibold text-zinc-200 light:text-zinc-800">Why are some characters different?</h4>
                    <p className="text-zinc-400 light:text-zinc-600 text-xs mt-2">JWT uses "Base64URL" encoding, which replaces + with - and / with _ to make the strings safe for URL paths.</p>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
