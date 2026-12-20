import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "default" | "white";
  showText?: boolean;
}

/**
 * Brand Logo Component
 * Displays the "HER" logo with gradient (purple to cyan)
 * Brand name is "لها" (Laha)
 * Uses next/image for automatic optimization (AVIF/WebP, lazy loading, responsive)
 */
export function Logo({ className, variant = "default" }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative">
        <Image
          src="/logo.png"
          alt="لها"
          width={48}
          height={48}
          className="h-12 w-auto object-contain"
          priority
          style={{
            filter: variant === "white" ? "brightness(0) invert(1)" : "none",
          }}
        />
      </div>
    </div>
  );
}
