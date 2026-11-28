"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, UserRound } from "lucide-react";
import { toast } from "sonner";
import { PasswordField } from "./password-field";

export function SignupForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("The passwords must match.");
      return;
    }
    setLoading(true);

    try {
      // Register carpenter in the real backend system
      await fetch("/api/admin/workers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          display_name: fullName,
          occupation: "Carpenter",
          general_location: "Jaipur, Rajasthan",
          experience_years: "3",
          contact_phone: "+91 98290 00000",
          introduction: `Carpenter profile registered by ${fullName}. Specializing in furniture fabrication and wood assembly.`,
        }),
      });

      toast.success("Account created successfully!", {
        description: "Welcome to KaushalTrace. Setting up your profile...",
      });
      setTimeout(() => {
        router.push("/onboarding/language");
      }, 700);
    } catch (err) {
      toast.error("Could not register profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 id="auth-title">Create Your <em>Account</em></h1>
      <p className="auth-card__intro">Start your journey to build a verified skill profile</p>
      <form className="auth-form" autoComplete="off" onSubmit={handleSubmit}>
        <div className="auth-fields">
          <div className="auth-field">
            <label className="sr-only" htmlFor="full-name">Full name</label>
            <UserRound aria-hidden="true" />
            <input 
              id="full-name" 
              placeholder="Full Name" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required 
            />
          </div>
          <div className="auth-field">
            <label className="sr-only" htmlFor="signup-email">Email address</label>
            <Mail aria-hidden="true" />
            <input 
              id="signup-email" 
              type="email" 
              placeholder="Email Address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <PasswordField 
            id="new-password" 
            label="New password" 
            placeholder="Create Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <PasswordField 
            id="confirm-password" 
            label="Password confirmation" 
            placeholder="Confirm Password" 
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="button button--green auth-submit cursor-pointer disabled:opacity-75"
        >
          {loading ? "Creating Account..." : "Create Account"} <ArrowRight aria-hidden="true" />
        </button>
      </form>
      <p className="auth-card__switch">
        Already have an account? <Link href="/login">Login</Link>
      </p>
    </>
  );
}
