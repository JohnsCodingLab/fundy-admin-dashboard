"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Mail, Lock, Eye, EyeOff, Zap, Shield, ArrowRight, Loader2,
  AlertCircle, CheckCircle, KeyRound, ArrowLeft
} from "lucide-react";

type Step = "request" | "verify" | "new-password" | "success";

// ─── Shared OTP boxes ─────────────────────────────────────────────────────────
function OtpBoxes({ code, setCode }: { code: string[]; setCode: (c: string[]) => void }) {
  const handleInput = (idx: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...code];
    next[idx] = val;
    setCode(next);
    if (val && idx < 5) (document.getElementById(`reset-otp-${idx + 1}`) as HTMLInputElement)?.focus();
  };
  const handleKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[idx] && idx > 0)
      (document.getElementById(`reset-otp-${idx - 1}`) as HTMLInputElement)?.focus();
  };
  return (
    <div className="flex gap-2 justify-center">
      {code.map((digit, idx) => (
        <input key={idx} id={`reset-otp-${idx}`} type="text" inputMode="numeric" maxLength={1}
          value={digit}
          onChange={e => handleInput(idx, e.target.value)}
          onKeyDown={e => handleKeyDown(idx, e)}
          className="w-12 h-14 text-center text-xl font-black text-white rounded-xl border focus:outline-none transition-all"
          style={{
            background: "rgba(22,15,29,0.9)",
            borderColor: digit ? "#52245C" : "rgba(44,30,58,0.8)",
            boxShadow: digit ? "0 0 0 2px rgba(82,36,92,0.25)" : "none",
          }} />
      ))}
    </div>
  );
}

function ErrorBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="flex items-center gap-2.5 p-3 rounded-xl mb-5 text-sm"
      style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171" }}>
      <AlertCircle className="w-4 h-4 shrink-0" /> {message}
    </div>
  );
}

// ─── Password strength meter ───────────────────────────────────────────────────
function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "8+ characters",        pass: password.length >= 8 },
    { label: "Uppercase letter",     pass: /[A-Z]/.test(password) },
    { label: "Lowercase letter",     pass: /[a-z]/.test(password) },
    { label: "Number",               pass: /\d/.test(password) },
    { label: "Special character",    pass: /[^A-Za-z0-9]/.test(password) },
  ];
  const score = checks.filter(c => c.pass).length;
  const colors = ["", "#ef4444", "#f97316", "#eab308", "#22c55e", "#10b981"];
  const labels = ["", "Very Weak", "Weak", "Fair", "Strong", "Very Strong"];

  return (
    <div className="space-y-2 mt-2">
      {/* Bar */}
      <div className="flex gap-1">
        {[1,2,3,4,5].map(i => (
          <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300"
            style={{ background: i <= score ? colors[score] : "rgba(44,30,58,0.8)" }} />
        ))}
      </div>
      {password && (
        <p className="text-[11px] font-bold" style={{ color: colors[score] }}>{labels[score]}</p>
      )}
      {/* Checklist */}
      {password && (
        <div className="grid grid-cols-2 gap-1 mt-2">
          {checks.map(c => (
            <div key={c.label} className="flex items-center gap-1.5">
              <CheckCircle className={`w-3 h-3 shrink-0 ${c.pass ? "text-emerald-400" : "text-[#3d3048]"}`} />
              <span className={`text-[10px] ${c.pass ? "text-[#9b8fa0]" : "text-[#3d3048]"}`}>{c.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep]                 = useState<Step>("request");
  const [email, setEmail]               = useState("");
  const [otpCode, setOtpCode]           = useState(["","","","","",""]);
  const [newPassword, setNewPassword]   = useState("");
  const [confirmPassword, setConfirm]   = useState("");
  const [showNew, setShowNew]           = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const [isLoading, setIsLoading]       = useState(false);
  const [error, setError]               = useState("");

  const passwordScore = [
    newPassword.length >= 8,
    /[A-Z]/.test(newPassword),
    /[a-z]/.test(newPassword),
    /\d/.test(newPassword),
    /[^A-Za-z0-9]/.test(newPassword),
  ].filter(Boolean).length;

  // ── handlers ────────────────────────────────────────────────
  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email) { setError("Please enter your email address."); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Please enter a valid email address."); return; }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsLoading(false);
    setStep("verify");
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const code = otpCode.join("");
    if (code.length < 6) { setError("Please enter all 6 digits."); return; }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsLoading(false);
    setStep("new-password");
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (passwordScore < 3) { setError("Please use a stronger password."); return; }
    if (newPassword !== confirmPassword) { setError("Passwords do not match."); return; }
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsLoading(false);
    setStep("success");
  };

  // ── background ──────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#0f0a14] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(56,21,64,0.5) 0%, transparent 70%)" }} />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,126,71,0.08) 0%, transparent 70%)" }} />
      </div>
      {/* Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="pgrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pgrid)" />
      </svg>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10 justify-center">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #381540, #52245C)" }}>
            <Zap className="w-4 h-4 text-white" />
          </div>
          <p className="text-white font-bold text-lg tracking-tight">Fundy Admin</p>
        </div>

        <div className="rounded-2xl p-8"
          style={{ background: "rgba(22,15,29,0.9)", border: "1px solid rgba(44,30,58,0.8)", backdropFilter: "blur(16px)" }}>

          {/* ── Step 1: Request ── */}
          {step === "request" && (
            <div className="fade-in">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(56,21,64,0.3)", border: "1px solid rgba(82,36,92,0.3)" }}>
                  <KeyRound className="w-5 h-5 text-[#9b8fa0]" />
                </div>
                <div>
                  <h1 className="text-xl font-black text-white">Reset your password</h1>
                  <p className="text-[11px] text-[#5a4d65]">Step 1 of 3 — Identify your account</p>
                </div>
              </div>

              <p className="text-sm text-[#6b5f75] mb-6">
                Enter the email address associated with your admin account and we'll send you a secure reset code.
              </p>

              <ErrorBanner message={error} />

              <form onSubmit={handleRequest} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-[#9b8fa0]">Email Address</label>
                  <div className="relative focus-ring rounded-xl border transition-colors"
                    style={{ borderColor: email ? "rgba(56,21,64,0.6)" : "rgba(44,30,58,0.8)", background: "rgba(15,10,20,0.6)" }}>
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a4d65]" />
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                      placeholder="admin@fundy.finance" autoComplete="email"
                      className="w-full pl-10 pr-4 py-3 bg-transparent text-sm text-white placeholder-[#3d3048] focus:outline-none rounded-xl" />
                  </div>
                </div>

                <button type="submit" disabled={isLoading}
                  className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all"
                  style={{
                    background: isLoading ? "rgba(56,21,64,0.4)" : "linear-gradient(135deg, #381540, #52245C)",
                    boxShadow: isLoading ? "none" : "0 4px 24px rgba(56,21,64,0.4)",
                  }}>
                  {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending code…</> : <>Send Reset Code <ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>

              <div className="mt-5 text-center">
                <a href="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5a4d65] hover:text-[#9b8fa0] transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to sign in
                </a>
              </div>
            </div>
          )}

          {/* ── Step 2: Verify OTP ── */}
          {step === "verify" && (
            <div className="fade-in">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(56,21,64,0.3)", border: "1px solid rgba(82,36,92,0.3)" }}>
                  <Mail className="w-5 h-5 text-[#9b8fa0]" />
                </div>
                <div>
                  <h1 className="text-xl font-black text-white">Check your email</h1>
                  <p className="text-[11px] text-[#5a4d65]">Step 2 of 3 — Enter verification code</p>
                </div>
              </div>

              <div className="p-4 rounded-xl mb-6"
                style={{ background: "rgba(56,21,64,0.12)", border: "1px solid rgba(82,36,92,0.2)" }}>
                <p className="text-[12px] text-[#6b5f75]">
                  We sent a 6-digit reset code to{" "}
                  <span className="text-white font-bold">{email}</span>.<br />
                  It expires in <span className="text-[#FF9D72] font-bold">10 minutes</span>.
                </p>
              </div>

              <ErrorBanner message={error} />

              <form onSubmit={handleVerify} className="space-y-5">
                <OtpBoxes code={otpCode} setCode={setOtpCode} />
                <button type="submit" disabled={isLoading || otpCode.join("").length < 6}
                  className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all"
                  style={{
                    background: isLoading || otpCode.join("").length < 6 ? "rgba(56,21,64,0.4)" : "linear-gradient(135deg, #381540, #52245C)",
                    boxShadow: isLoading || otpCode.join("").length < 6 ? "none" : "0 4px 24px rgba(56,21,64,0.4)",
                  }}>
                  {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Verifying…</> : <>Verify Code <ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>

              <div className="flex items-center justify-between mt-5">
                <button onClick={() => { setStep("request"); setOtpCode(["","","","","",""]); setError(""); }}
                  className="text-xs text-[#5a4d65] hover:text-[#9b8fa0] transition-colors font-bold flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button className="text-xs font-bold" style={{ color: "#FF9D72" }}>
                  Resend code
                </button>
              </div>
            </div>
          )}

          {/* ── Step 3: New Password ── */}
          {step === "new-password" && (
            <div className="fade-in">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(56,21,64,0.3)", border: "1px solid rgba(82,36,92,0.3)" }}>
                  <Lock className="w-5 h-5 text-[#9b8fa0]" />
                </div>
                <div>
                  <h1 className="text-xl font-black text-white">Create new password</h1>
                  <p className="text-[11px] text-[#5a4d65]">Step 3 of 3 — Set a strong password</p>
                </div>
              </div>

              <ErrorBanner message={error} />

              <form onSubmit={handleReset} className="space-y-4">
                {/* New password */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-[#9b8fa0]">New Password</label>
                  <div className="relative focus-ring rounded-xl border transition-colors"
                    style={{ borderColor: newPassword ? "rgba(56,21,64,0.6)" : "rgba(44,30,58,0.8)", background: "rgba(15,10,20,0.6)" }}>
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a4d65]" />
                    <input type={showNew ? "text" : "password"} value={newPassword}
                      onChange={e => setNewPassword(e.target.value)} placeholder="••••••••••••" autoComplete="new-password"
                      className="w-full pl-10 pr-11 py-3 bg-transparent text-sm text-white placeholder-[#3d3048] focus:outline-none rounded-xl" />
                    <button type="button" onClick={() => setShowNew(v => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5a4d65] hover:text-[#9b8fa0] transition-colors">
                      {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <PasswordStrength password={newPassword} />
                </div>

                {/* Confirm password */}
                <div className="space-y-1.5 mt-1">
                  <label className="text-[11px] font-bold uppercase tracking-widest text-[#9b8fa0]">Confirm Password</label>
                  <div className="relative focus-ring rounded-xl border transition-colors"
                    style={{
                      borderColor: confirmPassword
                        ? confirmPassword === newPassword ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"
                        : "rgba(44,30,58,0.8)",
                      background: "rgba(15,10,20,0.6)"
                    }}>
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5a4d65]" />
                    <input type={showConfirm ? "text" : "password"} value={confirmPassword}
                      onChange={e => setConfirm(e.target.value)} placeholder="••••••••••••" autoComplete="new-password"
                      className="w-full pl-10 pr-11 py-3 bg-transparent text-sm text-white placeholder-[#3d3048] focus:outline-none rounded-xl" />
                    <button type="button" onClick={() => setShowConfirm(v => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5a4d65] hover:text-[#9b8fa0] transition-colors">
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {confirmPassword && confirmPassword !== newPassword && (
                    <p className="text-[11px] text-rose-400 font-bold">Passwords do not match</p>
                  )}
                  {confirmPassword && confirmPassword === newPassword && (
                    <p className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Passwords match
                    </p>
                  )}
                </div>

                <button type="submit" disabled={isLoading || passwordScore < 3 || newPassword !== confirmPassword}
                  className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all mt-2"
                  style={{
                    background: isLoading || passwordScore < 3 || newPassword !== confirmPassword ? "rgba(56,21,64,0.4)" : "linear-gradient(135deg, #381540, #52245C)",
                    boxShadow: isLoading || passwordScore < 3 || newPassword !== confirmPassword ? "none" : "0 4px 24px rgba(56,21,64,0.4)",
                  }}>
                  {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Resetting password…</> : <>Reset Password <ArrowRight className="w-4 h-4" /></>}
                </button>
              </form>
            </div>
          )}

          {/* ── Step 4: Success ── */}
          {step === "success" && (
            <div className="fade-in text-center py-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)" }}>
                <CheckCircle className="w-8 h-8 text-emerald-400" />
              </div>

              <h2 className="text-2xl font-black text-white mb-2">Password reset!</h2>
              <p className="text-sm text-[#6b5f75] mb-2">
                Your password has been updated successfully. You can now sign in with your new credentials.
              </p>
              <p className="text-[11px] text-[#3d3048] mb-8">
                For security, all active sessions have been signed out.
              </p>

              <div className="p-4 rounded-xl mb-6"
                style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.15)" }}>
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  <p className="text-[11px] font-bold text-emerald-400 uppercase tracking-wide">Security tip</p>
                </div>
                <p className="text-[11px] text-[#6b5f75]">
                  Consider setting up an authenticator app for stronger 2FA protection on your next sign-in.
                </p>
              </div>

              <button onClick={() => router.push("/login")}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all"
                style={{ background: "linear-gradient(135deg, #381540, #52245C)", boxShadow: "0 4px 24px rgba(56,21,64,0.4)" }}>
                Go to Sign In <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Progress indicator (steps 1-3) */}
        {step !== "success" && (
          <div className="flex items-center justify-center gap-2 mt-6">
            {(["request","verify","new-password"] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full transition-all"
                  style={{
                    background: s === step ? "#52245C" : ["request","verify","new-password"].indexOf(step) > i ? "#381540" : "rgba(44,30,58,0.8)",
                    width: s === step ? "24px" : "8px",
                    borderRadius: s === step ? "4px" : "50%",
                  }} />
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-[11px] text-[#3d3048] mt-4">
          <Shield className="w-3 h-3 inline mr-1" />
          Fundy Security Platform · <a href="#" className="hover:text-[#5a4d65] transition-colors">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}
