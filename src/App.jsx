import { useCallback, useEffect, useRef, useState } from "react";

const App = () => {
  const [length, setLength] = useState(16);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  // useRef is used to keep a reference to an element in the DOM
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    // Include full alphabet (fixed missing 'H' and 'J')
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_=+[]{}~`";

    // Fixed loop count to generate exact length and fixed random index boundary
    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  // Copy the password to the clipboard
  const copyPasswordToClipboard = () => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate password on mount and option changes
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  // Dynamic Password Strength Meter logic
  const getPasswordStrength = () => {
    let score = length;
    if (numberAllowed) score += 3;
    if (charAllowed) score += 4;

    if (length < 8) {
      return { label: "Weak", color: "bg-rose-500", text: "text-rose-400", bars: 1 };
    }
    if (score < 14) {
      return { label: "Fair", color: "bg-amber-500", text: "text-amber-400", bars: 2 };
    }
    if (score < 20) {
      return { label: "Strong", color: "bg-emerald-500", text: "text-emerald-400", bars: 3 };
    }
    return { label: "Highly Secure", color: "bg-cyan-500", text: "text-cyan-400", bars: 4 };
  };

  const strength = getPasswordStrength();

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-950 text-slate-100 overflow-hidden relative">
      {/* Decorative Glow Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-indigo-600/20 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/15 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none translate-x-1/2 translate-y-1/2"></div>

      {/* Main Glassmorphic Card */}
      <div className="w-full max-w-lg bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-[0_0_50px_-12px_rgba(99,102,241,0.15)] relative z-10">
        
        {/* Header section */}
        <div className="flex items-center gap-3 mb-6 sm:mb-8 pb-4 border-b border-slate-800/60">
          <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">
              KeyForge
            </h1>
            <p className="text-xs text-slate-400 font-medium">Secure Password Generator</p>
          </div>
        </div>

        {/* Password Display Box */}
        <div className="space-y-2 mb-6">
          <label className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Generated Password</label>
          <div className="relative flex items-center bg-slate-950/70 border border-slate-800/80 rounded-xl overflow-hidden focus-within:border-indigo-500/40 focus-within:ring-2 focus-within:ring-indigo-500/10 transition-all shadow-inner">
            <input
              type="text"
              value={password}
              ref={passwordRef}
              readOnly
              placeholder="Select options to generate"
              className="w-full py-4 pl-4 pr-24 bg-transparent outline-none font-mono text-lg sm:text-xl text-cyan-400 select-all tracking-wide font-medium"
            />
            
            {/* Action buttons inside the input box */}
            <div className="absolute right-2 flex items-center gap-1.5">
              <button
                type="button"
                onClick={passwordGenerator}
                title="Regenerate"
                className="p-2 text-slate-400 hover:text-slate-200 active:scale-90 transition-all rounded-lg hover:bg-slate-800/60"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform hover:rotate-180 duration-500">
                  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                  <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                  <path d="M21 21v-5h-5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={copyPasswordToClipboard}
                className={`flex items-center justify-center p-2 rounded-lg font-medium text-sm transition-all active:scale-95 ${
                  copied
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5"
                    : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/10 px-3 py-1.5"
                }`}
              >
                {copied ? (
                  <span className="flex items-center gap-1 animate-pulse">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span className="text-xs">Copied</span>
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                    </svg>
                    <span className="text-xs">Copy</span>
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Password Strength Indicator */}
        <div className="bg-slate-950/40 border border-slate-800/50 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Strength</span>
          </div>

          <div className="flex items-center gap-3">
            <span className={`text-sm font-bold tracking-wide ${strength.text}`}>
              {strength.label}
            </span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={`w-2 h-4 rounded-sm transition-all duration-300 ${
                    bar <= strength.bars ? strength.color : "bg-slate-800"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Custom Input Controls */}
        <div className="space-y-6">
          {/* Length Slider Widget */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center">
              <label htmlFor="lengthInput" className="text-xs text-slate-400 font-semibold tracking-wider uppercase">
                Password Length
              </label>
              <span className="text-sm font-bold font-mono px-2 py-0.5 bg-slate-950 border border-slate-800 rounded-md text-indigo-400 shadow-inner">
                {length}
              </span>
            </div>
            <input
              id="lengthInput"
              type="range"
              min={8}
              max={64}
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-850 border border-slate-800/80 rounded-lg appearance-none cursor-pointer accent-indigo-500 transition-all focus:outline-none"
            />
          </div>

          {/* Checkbox Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Number Toggle Widget */}
            <div
              onClick={() => setNumberAllowed((prev) => !prev)}
              className={`flex items-center justify-between p-3.5 bg-slate-950/20 border rounded-xl cursor-pointer select-none transition-all ${
                numberAllowed
                  ? "border-indigo-500/40 bg-indigo-500/5 shadow-[0_0_15px_-3px_rgba(99,102,241,0.15)] text-indigo-200"
                  : "border-slate-850 hover:border-slate-800 hover:bg-slate-900/20 text-slate-400"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={numberAllowed ? "text-indigo-400" : "text-slate-500"}>
                  <line x1="10" x2="14" y1="2" y2="2" />
                  <line x1="12" x2="12" y1="2" y2="22" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="text-sm font-medium">Include Numbers</span>
              </div>
              <div
                className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                  numberAllowed
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "border-slate-800 bg-slate-950/60"
                }`}
              >
                {numberAllowed && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </div>
            </div>

            {/* Characters Toggle Widget */}
            <div
              onClick={() => setCharAllowed((prev) => !prev)}
              className={`flex items-center justify-between p-3.5 bg-slate-950/20 border rounded-xl cursor-pointer select-none transition-all ${
                charAllowed
                  ? "border-indigo-500/40 bg-indigo-500/5 shadow-[0_0_15px_-3px_rgba(99,102,241,0.15)] text-indigo-200"
                  : "border-slate-850 hover:border-slate-800 hover:bg-slate-900/20 text-slate-400"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={charAllowed ? "text-indigo-400" : "text-slate-500"}>
                  <path d="M12 2v20" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <span className="text-sm font-medium">Special Characters</span>
              </div>
              <div
                className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                  charAllowed
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "border-slate-800 bg-slate-950/60"
                }`}
              >
                {charAllowed && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;
