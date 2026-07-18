"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye, EyeOff, Zap, Shield, Lock, Mail, AlertCircle,
  ArrowRight, Loader2, Smartphone, MessageSquare, RefreshCw, Copy, Check
} from "lucide-react";

// ─── Shared brand panel ──────────────────────────────────────────────────────
function BrandPanel() {
  const stats = [
    { label: "Transactions Processed", value: "1.2M+" },
    { label: "Active Merchants", value: "8,400+" },
    { label: "Countries Served", value: "12" },
  ];
  return (
    <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-12 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(56,21,64,0.7) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,126,71,0.15) 0%, transparent 70%)" }} />
        <div className="absolute top-[40%] left-[30%] w-[300px] h-[300px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(82,36,92,0.3) 0%, transparent 70%)" }} />
      </div>
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="lgrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lgrid)" />
      </svg>

      <div className="relative z-10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #381540, #52245C)" }}>
          <Zap className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-white font-bold text-xl tracking-tight">Fundy</p>
          <p className="text-[#9b8fa0] text-[10px] font-bold uppercase tracking-widest">Admin Console</p>
        </div>
      </div>

      <div className="relative z-10 space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border"
            style={{ borderColor: "rgba(255,126,71,0.3)", color: "#FF9D72", background: "rgba(255,126,71,0.08)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7E47] animate-pulse" />
            Secure Operations Platform
          </div>
          <h1 className="text-5xl font-black text-white leading-tight tracking-tight">
            Unified Fintech<br />
            <span style={{ background: "linear-gradient(135deg, #52245C, #FF7E47)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Operations Hub
            </span>
          </h1>
          <p className="text-[#9b8fa0] text-base leading-relaxed max-w-sm">
            Complete control over payments, compliance, lending, logistics, HR, and your entire fintech ecosystem — in one place.
          </p>
        </div>
        <div className="flex gap-8">
          {stats.map(s => (
            <div key={s.label}>
              <p className="text-2xl font-black text-white">{s.value}</p>
              <p className="text-[11px] text-[#6b5f75] font-bold uppercase tracking-wide mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {["Payments", "Lending", "Compliance", "HR & Payroll", "Logistics", "Analytics"].map(tag => (
            <span key={tag} className="px-3 py-1 rounded-full text-[11px] font-bold text-[#9b8fa0] border"
              style={{ borderColor: "rgba(44,30,58,1)", background: "rgba(22,15,29,0.8)" }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-2 text-[11px] text-[#5a4d65]">
        <Shield className="w-3.5 h-3.5" />
        <span>256-bit AES encryption · SOC 2 Type II · PCI DSS Level 1</span>
      </div>
    </div>
  );
}

// ─── Shared OTP boxes ─────────────────────────────────────────────────────────
function OtpBoxes({
  code, setCode, idPrefix
}: { code: string[]; setCode: (c: string[]) => void; idPrefix: string }) {
  const handleInput = (idx: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...code];
    next[idx] = val;
    setCode(next);
    if (val && idx < 5) (document.getElementById(`${idPrefix}-${idx + 1}`) as HTMLInputElement)?.focus();
  };
  const handleKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[idx] && idx > 0)
      (document.getElementById(`${idPrefix}-${idx - 1}`) as HTMLInputElement)?.focus();
  };
  return (
    <div className="flex gap-2 justify-center">
      {code.map((digit, idx) => (
        <input
          key={idx}
          id={`${idPrefix}-${idx}`}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          onChange={e => handleInput(idx, e.target.value)}
          onKeyDown={e => handleKeyDown(idx, e)}
          className="w-12 h-14 text-center text-xl font-black text-white rounded-xl border focus:outline-none transition-all"
          style={{
            background: "rgba(22,15,29,0.9)",
            borderColor: digit ? "#52245C" : "rgba(44,30,58,0.8)",
            boxShadow: digit ? "0 0 0 2px rgba(82,36,92,0.25)" : "none",
          }}
        />
      ))}
    </div>
  );
}

// ─── Error banner ─────────────────────────────────────────────────────────────
function ErrorBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="flex items-center gap-2.5 p-3 rounded-xl mb-5 text-sm"
      style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171" }}>
      <AlertCircle className="w-4 h-4 shrink-0" /> {message}
    </div>
  );
}

// ─── Primary button ───────────────────────────────────────────────────────────
function PrimaryButton({ loading, disabled, label, loadingLabel, onClick, type = "submit" }: {
  loading?: boolean; disabled?: boolean; label: string; loadingLabel: string;
  onClick?: () => void; type?: "submit" | "button";
}) {
  const isDisabled = loading || disabled;
  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all duration-200"
      style={{
        background: isDisabled ? "rgba(56,21,64,0.4)" : "linear-gradient(135deg, #381540, #52245C)",
        boxShadow: isDisabled ? "none" : "0 4px 24px rgba(56,21,64,0.4)",
      }}
    >
      {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> {loadingLabel}</> : <>{label} <ArrowRight className="w-4 h-4" /></>}
    </button>
  );
}

// ─── TOTP Secret (demo) ───────────────────────────────────────────────────────
const DEMO_SECRET = "JBSWY3DPEHPK3PXP";
// QR encodes: otpauth://totp/Fundy%20Admin:admin%40fundy.finance?secret=JBSWY3DPEHPK3PXP&issuer=Fundy
const QR_PLACEHOLDER_URL =
  "https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=otpauth%3A%2F%2Ftotp%2FFundy%2520Admin%3Aadmin%2540fundy.finance%3Fsecret%3DJBSWY3DPEHPK3PXP%26issuer%3DFundy&bgcolor=0f0a14&color=f4effa&margin=10";

// ─── Main component ───────────────────────────────────────────────────────────
type Step =
  | "credentials"
  | "mfa-method"        // choose authenticator vs email
  | "totp-setup"        // first-time: scan QR
  | "totp-verify"       // enter TOTP code
  | "email-otp";        // enter email OTP

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail]             = useState("");
  const [password, setPassword]       = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading]     = useState(false);
  const [error, setError]             = useState("");
  const [step, setStep]               = useState<Step>("credentials");
  const [mfaCode, setMfaCode]         = useState(["","","","","",""]);
  const [secretCopied, setSecretCopied] = useState(false);

  // ── handlers ────────────────────────────────────────────────
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1300));
    if (password.length < 4) { setError("Invalid credentials. Please try again."); setIsLoading(false); return; }
    setIsLoading(false);
    setStep("mfa-method");
  };

  const handleTotpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = mfaCode.join("");
    if (code.length < 6) { setError("Please enter all 6 digits."); return; }
    setError("");
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsLoading(false);
    router.push("/");
  };

  const handleEmailOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = mfaCode.join("");
    if (code.length < 6) { setError("Please enter all 6 digits."); return; }
    setError("");
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsLoading(false);
    router.push("/");
  };

  const copySecret = () => {
    navigator.clipboard.writeText(DEMO_SECRET);
    setSecretCopied(true);
    setTimeout(() => setSecretCopied(false), 2000);
  };

  const resetMfa = () => { setMfaCode(["","","","","",""]); setError(""); };

  // ── render ───────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#0f0a14] flex overflow-hidden">
      <BrandPanel />

      {/* Right panel */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-6 sm:p-12 relative">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-20"
          style={{ background: "radial-gradient(circle, rgba(56,21,64,0.6) 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />

        <div className="w-full max-w-md relative z-10">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #381540, #52245C)" }}>
              <Zap className="w-4 h-4 text-white" />
            </div>
            <p className="text-white font-bold text-lg">Fundy Admin</p>
          </div>

          {/* ── STEP: Credentials ── */}
          {step === "credentials" && (
            <div className="fade-in">
              <div className="mb-8">
                <h2 className="text-2xl font-black text-white">Welcome back</h2>
                <p className="text-[#6b5f75] text-sm mt-1.5">Sign in to your admin account to continue</p>
              </div>

              <ErrorBanner message={error} />

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-[#9b8fa0]">Email Address</label>
                  <div className="relative focus-ring rounded-xl border transition-colors"
                    style={{ borderColor: email ? "rgba(56,21,64,0.6)" : "rgba(44,30,58,0.8)", background: "rgba(22,15,29,0.8)" }}>
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a4d65]" />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                      placeholder="admin@fundy.finance" autoComplete="email"
                      className="w-full pl-10 pr-4 py-3 bg-transparent text-sm text-white placeholder-[#3d3048] focus:outline-none rounded-xl" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-[#9b8fa0]">Password</label>
                  <div className="relative focus-ring rounded-xl border transition-colors"
                    style={{ borderColor: password ? "rgba(56,21,64,0.6)" : "rgba(44,30,58,0.8)", background: "rgba(22,15,29,0.8)" }}>
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a4d65]" />
                    <input type={showPassword ? "text" : "password"} value={password}
                      onChange={e => setPassword(e.target.value)} placeholder="••••••••••••" autoComplete="current-password"
                      className="w-full pl-10 pr-11 py-3 bg-transparent text-sm text-white placeholder-[#3d3048] focus:outline-none rounded-xl" />
                    <button type="button" onClick={() => setShowPassword(v => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5a4d65] hover:text-[#9b8fa0] transition-colors">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded accent-[#52245C]" />
                    <span className="text-[12px] text-[#6b5f75]">Remember this device</span>
                  </label>
                  <a href="/forgot-password" className="text-[12px] font-bold" style={{ color: "#FF9D72" }}>
                    Forgot password?
                  </a>
                </div>

                <PrimaryButton loading={isLoading} label="Continue" loadingLabel="Authenticating…" />
              </form>

              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px" style={{ background: "rgba(44,30,58,0.8)" }} />
                <span className="text-[11px] text-[#3d3048] font-bold">OR</span>
                <div className="flex-1 h-px" style={{ background: "rgba(44,30,58,0.8)" }} />
              </div>
              <button type="button" className="w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 border hover:opacity-80 transition-all"
                style={{ background: "rgba(22,15,29,0.8)", borderColor: "rgba(44,30,58,0.8)", color: "#9b8fa0" }}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                </svg>
                Continue with SSO
              </button>
              <p className="text-center text-[11px] text-[#3d3048] mt-6">
                Protected by Fundy Security Platform ·{" "}
                <a href="#" className="text-[#6b5f75] hover:text-[#9b8fa0] transition-colors">Privacy Policy</a>
              </p>
            </div>
          )}

          {/* ── STEP: Choose MFA method ── */}
          {step === "mfa-method" && (
            <div className="fade-in">
              <div className="mb-8">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: "linear-gradient(135deg, rgba(56,21,64,0.5), rgba(82,36,92,0.5))", border: "1px solid rgba(82,36,92,0.3)" }}>
                  <Shield className="w-5 h-5 text-[#9b8fa0]" />
                </div>
                <h2 className="text-2xl font-black text-white">Verify your identity</h2>
                <p className="text-[#6b5f75] text-sm mt-1.5">Choose how you'd like to complete two-factor authentication.</p>
              </div>

              <div className="space-y-3">
                {/* Authenticator app option */}
                <button
                  onClick={() => { resetMfa(); setStep("totp-setup"); }}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all hover:border-[#52245C] group"
                  style={{ background: "rgba(22,15,29,0.8)", borderColor: "rgba(44,30,58,0.8)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#381540]/40"
                    style={{ background: "rgba(56,21,64,0.2)", border: "1px solid rgba(82,36,92,0.2)" }}>
                    <Smartphone className="w-5 h-5 text-[#9b8fa0]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white">Authenticator App</p>
                    <p className="text-[11px] text-[#5a4d65] mt-0.5">Use Google Authenticator, Authy, or any TOTP app</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#3d3048] group-hover:text-[#9b8fa0] transition-colors" />
                </button>

                {/* Email OTP option */}
                <button
                  onClick={() => { resetMfa(); setStep("email-otp"); }}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all hover:border-[#52245C] group"
                  style={{ background: "rgba(22,15,29,0.8)", borderColor: "rgba(44,30,58,0.8)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors group-hover:bg-[#381540]/40"
                    style={{ background: "rgba(56,21,64,0.2)", border: "1px solid rgba(82,36,92,0.2)" }}>
                    <MessageSquare className="w-5 h-5 text-[#9b8fa0]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white">Email Code</p>
                    <p className="text-[11px] text-[#5a4d65] mt-0.5">Send a 6-digit code to <span className="text-[#6b5f75]">{email}</span></p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#3d3048] group-hover:text-[#9b8fa0] transition-colors" />
                </button>
              </div>

              <button onClick={() => { setStep("credentials"); setError(""); }}
                className="mt-6 text-xs text-[#5a4d65] hover:text-[#9b8fa0] transition-colors font-bold">
                ← Back to sign in
              </button>
            </div>
          )}

          {/* ── STEP: TOTP Setup (QR scan) ── */}
          {step === "totp-setup" && (
            <div className="fade-in">
              <div className="mb-6">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: "linear-gradient(135deg, rgba(56,21,64,0.5), rgba(82,36,92,0.5))", border: "1px solid rgba(82,36,92,0.3)" }}>
                  <Smartphone className="w-5 h-5 text-[#9b8fa0]" />
                </div>
                <h2 className="text-2xl font-black text-white">Set up authenticator</h2>
                <p className="text-[#6b5f75] text-sm mt-1.5">Scan the QR code with your authenticator app, then enter the 6-digit code it shows.</p>
              </div>

              {/* Step list */}
              <div className="space-y-2 mb-5">
                {[
                  "Open Google Authenticator, Authy, or any TOTP app",
                  "Tap + and choose Scan QR code",
                  "Scan the code below, then enter the 6 digits",
                ].map((s, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: "rgba(56,21,64,0.4)", border: "1px solid rgba(82,36,92,0.3)", color: "#9b8fa0" }}>
                      {i + 1}
                    </span>
                    <p className="text-[12px] text-[#6b5f75]">{s}</p>
                  </div>
                ))}
              </div>

              {/* QR Code */}
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-2xl" style={{ background: "rgba(22,15,29,0.9)", border: "1px solid rgba(44,30,58,0.8)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={QR_PLACEHOLDER_URL} alt="TOTP QR Code" width={180} height={180} className="rounded-lg" />
                </div>
              </div>

              {/* Manual entry / secret key */}
              <div className="mb-5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#5a4d65] mb-2 text-center">
                  Can't scan? Enter manually
                </p>
                <button
                  onClick={copySecret}
                  className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all hover:border-[#52245C]"
                  style={{ background: "rgba(22,15,29,0.8)", borderColor: "rgba(44,30,58,0.8)" }}>
                  <span className="text-sm font-mono font-bold text-[#9b8fa0] tracking-widest">{DEMO_SECRET}</span>
                  {secretCopied
                    ? <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    : <Copy className="w-4 h-4 text-[#5a4d65] shrink-0" />}
                </button>
              </div>

              <button onClick={() => setStep("totp-verify")}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 mb-3 transition-all"
                style={{ background: "linear-gradient(135deg, #381540, #52245C)", boxShadow: "0 4px 24px rgba(56,21,64,0.4)" }}>
                I've scanned it — Enter code <ArrowRight className="w-4 h-4" />
              </button>

              <button onClick={() => setStep("mfa-method")}
                className="w-full text-xs text-[#5a4d65] hover:text-[#9b8fa0] transition-colors font-bold">
                ← Choose different method
              </button>
            </div>
          )}

          {/* ── STEP: TOTP Verify ── */}
          {step === "totp-verify" && (
            <div className="fade-in">
              <div className="mb-8">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: "linear-gradient(135deg, rgba(56,21,64,0.5), rgba(82,36,92,0.5))", border: "1px solid rgba(82,36,92,0.3)" }}>
                  <Smartphone className="w-5 h-5 text-[#9b8fa0]" />
                </div>
                <h2 className="text-2xl font-black text-white">Enter authenticator code</h2>
                <p className="text-[#6b5f75] text-sm mt-1.5">
                  Open your authenticator app and enter the 6-digit code for <span className="font-bold text-[#9b8fa0]">Fundy Admin</span>.
                </p>
              </div>

              <ErrorBanner message={error} />

              {/* TOTP timer hint */}
              <div className="flex items-center gap-2 mb-4 p-2.5 rounded-xl"
                style={{ background: "rgba(56,21,64,0.15)", border: "1px solid rgba(82,36,92,0.2)" }}>
                <RefreshCw className="w-3.5 h-3.5 text-[#6b5f75] animate-spin" style={{ animationDuration: "30s" }} />
                <p className="text-[11px] text-[#6b5f75]">Codes refresh every 30 seconds. Use the current code shown in your app.</p>
              </div>

              <form onSubmit={handleTotpVerify} className="space-y-5">
                <OtpBoxes code={mfaCode} setCode={setMfaCode} idPrefix="totp" />
                <PrimaryButton
                  loading={isLoading} disabled={mfaCode.join("").length < 6}
                  label="Verify & Sign In" loadingLabel="Verifying…" />
              </form>

              <div className="flex items-center justify-between mt-5">
                <button onClick={() => { setStep("totp-setup"); resetMfa(); }}
                  className="text-xs text-[#5a4d65] hover:text-[#9b8fa0] transition-colors font-bold">
                  ← Re-scan QR
                </button>
                <button onClick={() => { setStep("mfa-method"); resetMfa(); }}
                  className="text-xs font-bold transition-colors" style={{ color: "#FF9D72" }}>
                  Use different method
                </button>
              </div>
            </div>
          )}

          {/* ── STEP: Email OTP ── */}
          {step === "email-otp" && (
            <div className="fade-in">
              <div className="mb-8">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: "linear-gradient(135deg, rgba(56,21,64,0.5), rgba(82,36,92,0.5))", border: "1px solid rgba(82,36,92,0.3)" }}>
                  <MessageSquare className="w-5 h-5 text-[#9b8fa0]" />
                </div>
                <h2 className="text-2xl font-black text-white">Check your email</h2>
                <p className="text-[#6b5f75] text-sm mt-1.5">
                  We sent a 6-digit code to <span className="font-bold text-[#9b8fa0]">{email}</span>. It expires in 10 minutes.
                </p>
              </div>

              <ErrorBanner message={error} />

              <form onSubmit={handleEmailOtp} className="space-y-5">
                <OtpBoxes code={mfaCode} setCode={setMfaCode} idPrefix="email-otp" />
                <PrimaryButton
                  loading={isLoading} disabled={mfaCode.join("").length < 6}
                  label="Verify & Sign In" loadingLabel="Verifying…" />
              </form>

              <div className="flex items-center justify-between mt-5">
                <button onClick={() => { setStep("mfa-method"); resetMfa(); }}
                  className="text-xs text-[#5a4d65] hover:text-[#9b8fa0] transition-colors font-bold">
                  ← Back
                </button>
                <button className="text-xs font-bold" style={{ color: "#FF9D72" }}>
                  Resend code
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
