import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      {/* Logo Icon - Stylized "M" */}
      <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-600 text-white font-bold text-lg shadow-lg">
        <span className="relative z-10">M</span>
        <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-purple-600 blur-md opacity-50" />
      </div>
      {showText && (
        <span className="font-bold text-xl tracking-tight">
          Mr<span className="text-primary">Shady</span>
        </span>
      )}
    </Link>
  );
}
