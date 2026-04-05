import Image from "next/image";
import Link from "next/link";

interface LogoMarkProps {
  compact?: boolean;
}

export function LogoMark({ compact = false }: LogoMarkProps) {
  return (
    <Link href="/" className={compact ? "brand brand--compact" : "brand"} aria-label="SmartStudy home">
      <span className="brand__logo-shell">
        <Image src="/smartstudy-logo.svg" alt="SmartStudy logo" width={44} height={44} priority />
      </span>
      <span className="brand__copy">
        <strong>SmartStudy</strong>
        {compact ? null : <span>Practice smarter. Compete sharper.</span>}
      </span>
    </Link>
  );
}
