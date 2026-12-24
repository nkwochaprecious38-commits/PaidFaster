import Image from "next/image";
import Link from "next/link";
export function Logo({ dark = false, size = 44 }: { dark?: boolean; size?: number }) {
  // The supplied logo is 619x490; crop-box ratio is preserved.
  return (
    <Link href="/" aria-label="PaidFaster home" className="inline-flex items-center">
      <Image src={dark ? "/logo-full-dark.png" : "/logo-full.png"} alt="PaidFaster" width={Math.round(size * 1.263)} height={size} priority unoptimized className="h-auto" style={{ height: size, width: "auto" }} />
    </Link>
  );
}
export function LogoMark({ size = 36 }: { size?: number }) {
  return <Image src="/logo-mark.png" alt="" width={size} height={Math.round(size * 0.96)} unoptimized />;
}
