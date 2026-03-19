import { useState, useCallback, useEffect } from "react";
import { useSeo } from "../hooks/useSeo";
import { CopyButton } from "../components/CopyButton";
import { ShieldCheck, RefreshCw } from "lucide-react";

export function PasswordGenerator() {
  useSeo("Secure Password Generator Online - QuickDevToolsHub", "Generate highly secure, random passwords instantly. Protect your online accounts with strong credentials.");

  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);

  const generatePassword = useCallback(() => {
    let charset = "";
    if (includeUpper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLower) charset += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) charset += "0123456789";
    if (includeSymbols) charset += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    if (!charset) {
      setPassword("Please select at least one option.");
      return;
    }

    let newPassword = "";
    const randomBuffer = new Uint32Array(length);
    self.crypto.getRandomValues(randomBuffer);
    for (let i = 0; i < length; i++) {
      newPassword += charset[randomBuffer[i] % charset.length];
    }
    setPassword(newPassword);
  }, [length, includeUpper, includeLower, includeNumbers, includeSymbols]);

  // Initial generation
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    generatePassword();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-6">
      <div className="text-center space-y-4 pb-6 border-b border-zinc-900/50">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10 mb-2 border border-indigo-500/20 shadow-lg shadow-indigo-500/10">
          <ShieldCheck className="h-8 w-8 text-indigo-400" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-zinc-100">Strong Password Generator</h1>
        <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
          Create complex, highly secure passwords to protect your online accounts using our free online password generator. Customize length, symbols, and casing dynamically and copy the result with one click.
        </p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 md:p-8 shadow-xl space-y-8 max-w-xl mx-auto">
        <div className="relative group">
          <div className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-5 font-mono text-xl text-center text-zinc-100 break-all min-h-[5rem] flex items-center justify-center shadow-inner pt-6 pb-8">
            {password === "Please select at least one option." ? (
              <span className="text-red-400 text-sm font-sans">{password}</span>
            ) : (
              password
            )}
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 w-full max-w-[280px]">
            <CopyButton textToCopy={password} text="Copy Password" variant="default" className="flex-1 shadow-lg shadow-indigo-500/25 transition-transform hover:-translate-y-0.5" />
            <button 
              onClick={generatePassword}
              className="h-9 w-9 flex-shrink-0 flex items-center justify-center rounded-md font-medium bg-zinc-800 text-zinc-100 border border-zinc-700 hover:bg-zinc-700 transition"
              title="Generate alternative"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm">
              <label className="text-zinc-300 font-medium">Password Length</label>
              <span className="text-indigo-400 font-bold bg-indigo-500/10 px-3 py-1 rounded-md">{length}</span>
            </div>
            <input
              type="range"
              min="6"
              max="128"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-indigo-500 h-2.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer border border-zinc-800 inline-block focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <CheckboxLabel label="Uppercase (A-Z)" checked={includeUpper} onChange={setIncludeUpper} />
            <CheckboxLabel label="Lowercase (a-z)" checked={includeLower} onChange={setIncludeLower} />
            <CheckboxLabel label="Numbers (0-9)" checked={includeNumbers} onChange={setIncludeNumbers} />
            <CheckboxLabel label="Symbols (!@#)" checked={includeSymbols} onChange={setIncludeSymbols} />
          </div>
        </div>
      </div>

      {/* SEO Content Section */}
      <div className="mt-16 pt-12 border-t border-zinc-800 space-y-12">
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">What is a Strong Password Generator?</h2>
          <p className="text-zinc-400 leading-relaxed">
            A Strong Password Generator is an essential online security tool that automatically creates highly secure, complex passwords. With the rise of automated cyberattacks and brute-force cracking, using simple, memorable passwords or reusing the same password across multiple websites puts you at significant risk of identity theft and data breaches.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            Our free password generator securely produces random combinations using the <code>crypto</code> API native to your browser. By mixing uppercase letters, lowercase letters, numbers, and special symbols, our tool ensures your accounts are safeguarded with unguessable credentials mathematically resistant to modern dictionary attacks.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">How to Use the Password Generator</h2>
          <ul className="list-decimal list-inside space-y-2 text-zinc-400">
            <li>Select your desired password length using the interactive slider. (We recommend at least 16 characters for critical accounts).</li>
            <li>Toggle the checkboxes below to include uppercase letters, lowercase letters, numbers, and symbols according to the target website’s requirements.</li>
            <li>The generated password instantly updates in the secured display box above.</li>
            <li>If you want a different combination with the same settings, click the refresh <strong>Generate alternative</strong> icon.</li>
            <li>Press <strong>Copy Password</strong> to instantly save the secure string to your clipboard and paste it into your password manager or sign-up form.</li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">Password Examples by Strength</h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            Not all passwords are created equal. Here are examples of how length and character complexity significantly alter password security:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-zinc-950 p-4 rounded-lg border border-red-500/20">
              <span className="block text-xs font-semibold text-red-400 mb-2 uppercase tracking-wide flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Weak (8 Char, Letters Only)
              </span>
              <code className="text-sm font-mono text-zinc-300">applebee</code>
            </div>
            <div className="bg-zinc-950 p-4 rounded-lg border border-indigo-500/30 shadow-indigo-500/10">
              <span className="block text-xs font-semibold text-indigo-400 mb-2 uppercase tracking-wide flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Strong (16 Char, All Symbols)
              </span>
              <code className="text-sm font-mono text-zinc-300 break-all">x2$L9p!Qv#8mZ^Wk</code>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-100">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">Are the passwords generated safely?</h3>
              <p className="text-zinc-400">Yes, the password generator uses secure, cryptographic random generation (specifically `crypto.getRandomValues`) natively in your browser. No passwords are generated on our servers, and no records of your passwords are ever logged, tracked, or transmitted over the internet.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">How long should my password be?</h3>
              <p className="text-zinc-400">Security experts recommend that passwords should be a minimum of 16 characters long. For highly sensitive master passwords (like for a password manager or main email account), aim for at least 20 to 24 characters with maximum complexity.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-2">What happens if I turn off all the options?</h3>
              <p className="text-zinc-400">Our generator requires at least one character set (e.g., Lowercase) to be selected to build a password. If you deselect all checkboxes, the tool will prompt you to select at least one option before it resumes generating secure configurations.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function CheckboxLabel({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-3 p-3.5 rounded-lg border border-zinc-800 bg-zinc-950/50 cursor-pointer hover:border-zinc-700 hover:bg-zinc-800/80 transition shadow-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="form-checkbox h-5 w-5 text-indigo-500 rounded border-zinc-700 bg-zinc-900 focus:ring-indigo-500 focus:ring-offset-zinc-900 transition-colors"
      />
      <span className="text-sm font-medium text-zinc-300 select-none">{label}</span>
    </label>
  );
}
