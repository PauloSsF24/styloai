import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "full" | "symbol";
  className?: string;
};

export function Logo({
  variant = "full",
  className,
}: LogoProps) {
  if (variant === "symbol") {
    return (
      <Image
        src="/brand/symbol.svg"
        alt="VesteView"
        width={40}
        height={30}
        className={cn("h-auto shrink-0", className)}
      />
    );
  }

  return (
    <div className={cn("w-[180px] max-w-full", className)}>
      <Image
        src="/brand/logo-light.svg"
        alt="VesteView"
        width={436}
        height={120}
        loading="eager"
        className="block h-auto w-full dark:hidden"
      />

      <Image
        src="/brand/logo-dark.svg"
        alt="VesteView"
        width={436}
        height={120}
        loading="eager"
        className="hidden h-auto w-full dark:block"
      />
    </div>
  );
}