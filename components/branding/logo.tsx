import React from 'react';
import Link from 'next/link';
import { Hammer, Home } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'light' | 'dark';
  showTagline?: boolean;
}

/**
 * Clean code-based brand logo matching the visual identity:
 * A house silhouette with a hammer icon inside, followed by "KaushalTrace"
 * and "Skill • Work • Portfolio" tagline.
 * User instruction: "logo is also the image so also do not add there code" (i.e. do not use cropped screenshot, keep a clean code component/SVG).
 */
export function Logo({ className, variant = 'default', showTagline = true }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <Link href="/" className={cn("inline-flex items-center gap-3 group select-none", className)}>
      <div className={cn(
        "relative flex items-center justify-center w-10 h-10 rounded-xl transition-transform group-hover:scale-105 shadow-sm",
        isLight ? "bg-[#CDE447] text-[#103B24]" : "bg-[#103B24] text-[#CDE447]"
      )}>
        {/* House + Hammer visual mark */}
        <Home className="w-5 h-5 stroke-[2.2]" />
        <Hammer className="w-3.5 h-3.5 absolute -bottom-0.5 -right-0.5 transform -rotate-12 stroke-[2.5] text-[#C56317]" />
      </div>
      <div className="flex flex-col">
        <div className="flex items-center">
          <span className={cn("text-xl font-bold tracking-tight", isLight ? "text-white" : "text-[#103B24]")}>
            Kaushal
          </span>
          <span className="text-xl font-bold tracking-tight text-[#C56317]">
            Trace
          </span>
        </div>
        {showTagline && (
          <span className={cn(
            "text-[10px] font-medium tracking-wider uppercase -mt-0.5",
            isLight ? "text-white/70" : "text-[#646A60]"
          )}>
            Skill • Work • Portfolio
          </span>
        )}
      </div>
    </Link>
  );
}
