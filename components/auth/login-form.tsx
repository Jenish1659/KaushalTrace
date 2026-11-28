"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail } from "lucide-react";
import { toast } from "sonner";
import { GoogleLoginButton } from "./google-login-button";
import { PasswordField } from "./password-field";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("ramesh.kumar@example.com");
  const [password, setPassword] = useState("••••••••");
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    toast.success("Welcome back, Ramesh!", {
      description: "Redirecting to your carpenter dashboard...",
    });
    setTimeout(() => {
      router.push("/dashboard");
    }, 700);
  };

  return (
    <>
      <h1 id="auth-title">Welcome Back</h1>
      <p className="auth-card__intro">Login to continue to your skill profile</p>
      <form className="auth-form" autoComplete="off" onSubmit={handleSubmit}>
        <div className="auth-fields">
          <div className="auth-field">
            <label className="sr-only" htmlFor="login-email">Email address</label>
            <Mail aria-hidden="true" />
            <input 
              id="login-email" 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            onClick={() => toast.info("Password reset instructions sent to your email.")}
          >
            Forgot Password?
          </button>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="button button--green auth-submit cursor-pointer disabled:opacity-75"
        >
          {loading ? "Logging in..." : "Login"} <ArrowRight aria-hidden="true" />
        </button>
        <div className="auth-separator"><span>or continue with</span></div>
        <GoogleLoginButton 
          onClick={() => {
            toast.info("Connecting to Google OAuth...");
            setTimeout(() => router.push("/dashboard"), 700);
          }} 
        />
      </form>
      <p className="auth-card__switch">
        Don&apos;t have an account? <Link href="/register">Get Started</Link>
      </p>
    </>
  );
}
