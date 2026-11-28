import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/auth-layout";
import { SignupForm } from "@/components/auth/signup-form";

export const metadata: Metadata = { 
  title: "Sign Up | KaushalTrace",
  description: "Create your KaushalTrace account and turn real work into verified skills." 
};

export default function RegisterPage() {
  return (
    <AuthLayout variant="register">
      <SignupForm />
    </AuthLayout>
  );
}
