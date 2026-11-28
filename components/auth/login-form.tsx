"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, UserCheck, Shield } from "lucide-react";
import { toast } from "sonner";
import { GoogleLoginButton } from "./google-login-button";
import { PasswordField } from "./password-field";

export function LoginForm() {
  const router = useRouter();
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
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Invalid Email/Artisan ID or password.");
      }

      if (data.user?.role === "admin") {
        toast.success("Welcome, Administrator!", {
          description: "Opening KaushalTrace Governance & Admin Center...",
        });
        setTimeout(() => router.push("/admin"), 600);
      } else {
        const artisanName = data.user?.fullName || "Artisan Craftsman";
        const idLabel = data.user?.artisanId ? ` (${data.user.artisanId})` : "";
        toast.success(`Welcome back, ${artisanName}!`, {
          description: `Logged in successfully${idLabel}. Loading your dashboard...`,
        });
        if (typeof window !== "undefined") {
          localStorage.setItem("kt_user_session", JSON.stringify(data.user));
        }
        setTimeout(() => router.push("/dashboard"), 600);
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to log in. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 id="auth-title">Welcome Back</h1>
      <p className="auth-card__intro">Log in with your Email Address or Artisan ID (e.g. 0000001)</p>
      <form className="auth-form" autoComplete="off" onSubmit={handleSubmit}>
        <div className="auth-fields">
          <div className="auth-field">
            <label className="sr-only" htmlFor="login-identifier">Email or Artisan ID</label>
            <UserCheck aria-hidden="true" className="w-5 h-5 text-[#103B24]" />
            <input 
              id="login-identifier" 
              type="text" 
              placeholder="Email or Artisan ID (e.g. 0000001 or KT-ART-0000001)" 
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required 
            />
          </div>
          <PasswordField 
            id="login-password" 
            label="Password" 
            placeholder="Enter your password" 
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
            /> Remember me
          </label>
          <button 
            className="auth-text-button cursor-pointer" 
            type="button" 
            onClick={() => toast.info("Enter your registered Artisan ID or email to request password reset.")}
          >
            Forgot Password?
          </button>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="button button--green auth-submit cursor-pointer disabled:opacity-75"
        >
          {loading ? "Verifying..." : "Login"} <ArrowRight aria-hidden="true" />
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

        <div className="auth-separator"><span>or continue with</span></div>
        <GoogleLoginButton 
          onClick={() => {
            toast.info("Connecting to Google OAuth...");
            setTimeout(() => router.push("/dashboard"), 700);
          }} 
        />
      </form>
      <p className="auth-card__switch">
        Don&apos;t have an artisan account? <Link href="/register">Register as Artisan</Link>
      </p>
    </>
  );
}
