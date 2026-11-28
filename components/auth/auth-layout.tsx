import type { ReactNode } from "react";
import { Brand } from "@/components/branding/logo";
import { PhotoFrame } from "@/components/shared/curved-image";
import { AuthVisualPanel } from "./auth-visual-panel";

export function AuthLayout({ variant, children }: { variant: "login" | "register"; children: ReactNode }) {
  return (
    <main className={`auth auth--${variant}`}>
      <PhotoFrame variant={variant} photo={variant === "login" ? "workbench" : "signup-workbench"} />
      <div className="auth__bottom-curve" aria-hidden="true" />
      <div className="auth__inner">
        <Brand auth />
        <section className="auth-card" aria-labelledby="auth-title">
          {children}
        </section>
        <AuthVisualPanel variant={variant} />
      </div>
    </main>
  );
}
