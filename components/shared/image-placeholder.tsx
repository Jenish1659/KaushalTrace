import React from 'react';
import { cn } from '@/lib/utils/cn';
import { Image as ImageIcon } from 'lucide-react';

interface ImagePlaceholderProps {
  alt?: string;
  className?: string;
  aspectRatio?: 'square' | 'video' | 'wide' | 'tall';
  label?: string;
}

/**
 * Clean UI image placeholder as explicitly required by the user instructions:
 * "where the image is requried i will give u do not add the screen shot or the cut of the image...
 * images are required blank at that page do not put anything just simply write image only understood"
 */
export function ImagePlaceholder({
  alt = 'Image',
  className,
  aspectRatio = 'video',
  label = 'Image',
}: ImagePlaceholderProps) {
  const aspectClasses = {
    square: 'aspect-square',
    video: 'aspect-video',
    wide: 'aspect-[21/9]',
    tall: 'aspect-[3/4]',
  }[aspectRatio];

  return (
    <div
      className={cn(
        'relative flex flex-col items-center justify-center bg-[#EEE3D3]/50 border border-[#DED8CB] rounded-xl overflow-hidden text-[#646A60] transition-colors',
        aspectClasses,
        className
      )}
      role="img"
      aria-label={alt}
    >
      <div className="flex flex-col items-center justify-center gap-1.5 p-3 text-center">
        <div className="w-8 h-8 rounded-full bg-[#103B24]/10 flex items-center justify-center text-[#103B24]">
          <ImageIcon className="w-4 h-4" />
        </div>
        <span className="text-xs font-medium tracking-wide uppercase text-[#172D20]/70">
          {label}
        </span>
      </div>
    </div>
  );
}
