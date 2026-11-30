"use client";

import React from "react";
import Image from "next/image";

interface AdminBannerProps {
  titleDark: string;
  titleOrange: string;
  subtitle: string;
}

export function AdminBanner({ titleDark, titleOrange, subtitle }: AdminBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-white/90 via-white/75 to-transparent backdrop-blur-xl border border-white/70 p-5 md:p-6 shadow-xs flex items-center justify-between min-h-[100px]">
      {/* Left text container constrained so it never touches the right artisan illustration */}
      <div className="space-y-1.5 z-10 max-w-[55%] md:max-w-[52%] lg:max-w-[56%]">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#16271D]">
          {titleDark} <span className="text-[#D45B28]">{titleOrange}</span>
        </h1>
        <p className="text-xs md:text-sm text-[#4D6354] font-medium leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Decorative Woodcraft Artisan Banner on Right */}
      <div className="absolute right-0 top-0 bottom-0 w-[42%] max-w-[440px] hidden md:block select-none pointer-events-none">
        <div className="relative w-full h-full">
          <Image
            src="/images/admin/admin_banner_craft.png"
            alt="Artisan woodcraft workbench"
            fill
            sizes="(max-width: 767px) 1px, (max-width: 1300px) 32vw, 440px"
            className="object-cover object-left"
          />
        </div>
      </div>
    </div>
  );
}
