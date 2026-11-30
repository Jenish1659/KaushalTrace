import React from "react";
import Image from "next/image";
import loginWorkshop from "@/public/images/auth/login-workshop.webp";
import signupWorkshop from "@/public/images/auth/signup-workshop.webp";

const photos = {
  marking: { alt: "Carpenter using a yellow pencil to mark a plank", path: "/images/home/hero-carpenter.webp", width: 1536, height: 1024 },
  planing: { alt: "Carpenter smoothing a plank with a hand plane", path: "/images/how-it-works/process-hero.webp", width: 1800, height: 600 },
  carpenter: { alt: "Carpenter leaning on his workbench", path: "/images/for-workers/workers-hero.webp", width: 1800, height: 600 },
  workbench: { alt: "Chisel, tape measure, and wood shavings on a workshop bench", source: loginWorkshop },
  "signup-workbench": { alt: "Woodworking chisel, pencil, and tape measure on a workshop bench", source: signupWorkshop },
  "bench-strip": { alt: "Woodworking tools and shavings on a workbench", path: "/images/home/workshop-tools.webp", width: 1400, height: 467 },
} as const;

export type PhotoName = keyof typeof photos;

export function WorkshopPhoto({ 
  name, 
  decorative = false, 
  eager = false,
  sizes = "(max-width: 900px) 100vw, 58vw",
  className = ""
}: {
  name: PhotoName;
  decorative?: boolean;
  eager?: boolean;
  sizes?: string;
  className?: string;
}) {
  const photo = photos[name];
  const localImage = "source" in photo;

  return (
    <Image
      className={`workshop-photo workshop-photo--${name} ${className}`}
      src={localImage ? photo.source : photo.path}
      sizes={sizes}
      width={localImage ? undefined : photo.width}
      height={localImage ? undefined : photo.height}
      alt={decorative ? "" : photo.alt}
      placeholder={localImage ? "blur" : "empty"}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}

const framePaths = {
  home: {
    edge: "M 269 0 H 1000 V 1000 C 850 1000 771 978 656 930 C 511 868 386 841 195 850 C 69 857 2 775 0 657 C -5 478 94 172 269 0 Z",
    photo: "M 363 0 H 1000 V 864 C 917 933 833 974 740 948 C 583 903 422 838 194 852 C 108 858 48 808 32 720 C 9 592 148 171 363 0 Z",
    line: "M 244 0 C 117 95 32 121 11 270 C -9 405 103 522 19 655 C -16 810 91 851 194 852 C 422 838 583 903 740 948 C 833 974 917 933 1000 864",
  },
  compact: {
    edge: "M 249 0 H 1000 V 949 C 910 1041 810 1016 676 940 C 468 819 252 765 70 797 C 6 799 -9 708 9 554 C 41 326 145 122 249 0 Z",
    photo: "M 308 0 H 1000 V 657 C 930 902 823 1031 705 970 C 494 848 302 786 82 800 C 67 584 143 263 308 0 Z",
    line: "M 213 0 C 73 154 8 342 6 510 C 3 656 82 722 82 800 C 302 786 494 848 705 970 C 823 1031 930 902 1000 657",
  },
  login: {
    edge: "M 263 0 H 1000 V 1000 H 0 C 143 839 173 687 143 533 C 90 328 112 170 263 0 Z",
    photo: "M 563 0 H 1000 V 1000 H 64 C 178 835 194 690 143 533 C 156 391 264 165 563 0 Z",
    rim: "M 311 0 H 1000 V 1000 H 64 C 178 835 198 689 143 533 C 99 338 129 170 311 0 Z",
  },
  register: {
    edge: "M 277 0 H 1000 V 1000 H 0 C 125 800 216 616 197 467 C 162 324 126 185 277 0 Z",
    photo: "M 590 0 H 1000 V 1000 H 67 C 187 788 236 649 206 474 C 219 263 376 145 590 0 Z",
    rim: "M 350 0 H 1000 V 1000 H 68 C 188 796 236 649 206 474 C 155 316 154 156 350 0 Z",
  },
} as const;

export function PhotoFrame({ 
  variant, 
  photo,
  src,
  alt = "Artisan woodworking craft",
  className = ""
}: { 
  variant: keyof typeof framePaths; 
  photo?: PhotoName;
  src?: string;
  alt?: string;
  className?: string;
}) {
  const paths = framePaths[variant];
  const clip = `photo-${variant}`;

  // When a direct pre-composited image source is provided (already has organic curves/transparent margins)
  if (src) {
    return (
      <div className={`photo-frame photo-frame--${variant} ${className}`}>
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={1400}
          className="workshop-photo"
          fetchPriority="high"
        />
      </div>
    );
  }

  // Fallback to SVG clipPath and vector geometry for raw rectangular photos
  return (
    <div className={`photo-frame photo-frame--${variant} ${className}`}>
      <svg className="photo-frame__geometry" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id={clip} clipPathUnits="objectBoundingBox">
            <path d={paths.photo} transform="scale(.001)" />
          </clipPath>
          <linearGradient id={`${clip}-green`} x1="0" x2="1" y1="1" y2="0">
            <stop stopColor="#718346" /><stop offset=".46" stopColor="#1d5036" /><stop offset="1" stopColor="#082c1b" />
          </linearGradient>
          <linearGradient id={`${clip}-lime`} x1="0" x2=".6" y1=".8" y2="0">
            <stop stopColor="#eee98c" /><stop offset=".45" stopColor="#a7c700" /><stop offset="1" stopColor="#e4ef62" />
          </linearGradient>
        </defs>
        <path d={paths.edge} fill={`url(#${clip}-${"rim" in paths ? "lime" : "green"})`} />
        {"rim" in paths && <path d={paths.rim} fill={`url(#${clip}-green)`} />}
      </svg>
      <div className="photo-frame__image" style={{ clipPath: `url(#${clip})` }}>
        {photo && (
          <WorkshopPhoto
            name={photo}
            eager={variant === "home" || variant === "compact"}
            sizes={variant === "login" || variant === "register"
              ? "(max-width: 570px) calc(100vw - 40px), (max-width: 760px) 530px, 58vw"
              : undefined}
          />
        )}
      </div>
      {"line" in paths && (
        <svg className="photo-frame__stroke" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
          <path d={paths.line} fill="none" stroke="#d89019" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </div>
  );
}
