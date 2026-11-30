"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, UserCheck, Shield } from "lucide-react";
import { toast } from "sonner";
import { GoogleLoginButton } from "./google-login-button";
import { PasswordField } from "./password-field";
import { VoiceInputButton } from "@/components/ui/voice-input-button";
import { useLanguage } from "@/lib/i18n/language-context";

export function LoginForm() {
  const router = useRouter();
  const { translateText } = useLanguage();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      toast.error("Please enter your Email or Artisan ID and Password.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim(), password, rememberMe }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Invalid Email/Artisan ID or password.");
      }

      if (data.user?.role === "admin") {
        toast.success("Welcome, Administrator!", {
          description: "Opening KaushalTrace Governance & Admin Center...",
        });
        router.push("/admin");
      } else {
        const artisanName = data.user?.fullName || "Artisan Craftsman";
        const idLabel = data.user?.artisanId ? ` (${data.user.artisanId})` : "";
        toast.success(`Welcome back, ${artisanName}!`, {
          description: `Logged in successfully${idLabel}. Loading your dashboard...`,
        });
        if (typeof window !== "undefined") {
          try {
            if (rememberMe) {
              localStorage.setItem("kt_user_session", JSON.stringify(data.user));
              sessionStorage.removeItem("kt_user_session");
            } else {
              sessionStorage.setItem("kt_user_session", JSON.stringify(data.user));
              localStorage.removeItem("kt_user_session");
            }
          } catch {
            // Navigation can continue using the server-issued session cookie.
          }
        }
        router.push("/dashboard");
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to log in. Please check your credentials.");
      setLoading(false);
    }
  };

  return (
    <>
      <h1 id="auth-title">{translateText("Welcome Back")}</h1>
      <p className="auth-card__intro">{translateText("Log in with your Email Address or Artisan ID (e.g. 0000001)")}</p>
      <form className="auth-form" autoComplete="off" onSubmit={handleSubmit}>
        <div className="auth-fields">
          <div className="auth-field relative">
            <label className="sr-only" htmlFor="login-identifier">{translateText("Email or Artisan ID")}</label>
            <UserCheck aria-hidden="true" className="w-5 h-5 text-[#103B24]" />
            <input 
              id="login-identifier" 
              type="text" 
              placeholder={translateText("Email or Artisan ID")} 
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required 
              className="pr-10"
            />
            <div className="absolute right-2 inset-y-0 flex items-center">
              <VoiceInputButton onTranscript={(txt) => setIdentifier(txt.replace(/\s+/g, ""))} size="sm" />
            </div>
          </div>
          <PasswordField 
            id="login-password" 
            label={translateText("Password")} 
            placeholder={translateText("Enter your password")} 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="auth-options">
          <label>
            <input 
              type="checkbox" 
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            /> {translateText("Remember me")}
          </label>
          <button 
            className="auth-text-button cursor-pointer" 
            type="button" 
            onClick={() => toast.info("Enter your registered Artisan ID or email to request password reset.")}
          >
            {translateText("Forgot password?")}
          </button>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="button button--green auth-submit cursor-pointer disabled:opacity-75"
        >
          {loading ? "..." : translateText("Log In")} <ArrowRight aria-hidden="true" />
        </button>

        {/* Demo Admin Quick Hint */}
        <div className="mt-3 p-2.5 rounded-xl bg-[#FAF5ED] border border-[#E8DEC8] flex items-center justify-between text-[11px] text-[#4D6354]">
          <span className="flex items-center gap-1.5 font-medium">
            <Shield className="w-3.5 h-3.5 text-[#103B24]" />
            <span>Admin Console:</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setIdentifier("admin@kaushaltrace.org");
              setPassword("admin123");
            }}
            className="font-bold text-[#103B24] hover:underline cursor-pointer"
          >
            Auto-fill Admin
          </button>
        </div>

        <div className="auth-separator"><span>{translateText("Or continue with")}</span></div>
        <GoogleLoginButton 
          onClick={() => {
            toast.info(translateText("Google OAuth is linked to registered artisan accounts. Please enter your email and password above to log in securely."));
          }} 
        />
      </form>
      <p className="auth-card__switch">
        {translateText("Don't have an account?")} <Link href="/register" prefetch={false}>{translateText("Create an account")}</Link>
      </p>
    </>
  );
}
