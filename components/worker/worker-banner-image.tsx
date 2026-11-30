import Image from "next/image";

interface WorkerBannerImageProps {
  className?: string;
  preload?: boolean;
  sizes?: string;
}

export function WorkerBannerImage({
  className = "md:flex",
  preload = true,
  sizes,
}: WorkerBannerImageProps) {
  return (
    <div className={`absolute right-0 top-0 bottom-0 pointer-events-none hidden items-center justify-end overflow-hidden ${className}`}>
      <Image
        src="/images/dashboard/carpenter-banner-transparent.png"
        alt="Master Carpenter at Work Bench"
        width={715}
        height={199}
        sizes={sizes}
        className="h-full w-auto object-contain object-right"
        preload={preload}
      />
    </div>
  );
}
