import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/templates", label: "Templates" },
  { href: "/features", label: "Features" },
  { href: "/ats-checker", label: "ATS Checker" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="no-print bg-[#10132e] text-white">
      <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-x-10 gap-y-8 px-5 py-9 sm:px-8 lg:px-12">
        <div className="min-w-0">
          <Link href="/" aria-label="Resumly home" className="flex items-center gap-2.5">
            <Image
              src="/Resumly.png"
              alt=""
              width={40}
              height={40}
              className="size-10 shrink-0 object-contain"
            />
            <span className="text-[22px] font-extrabold tracking-tight">Resumly</span>
          </Link>
          <p className="mt-2 text-sm text-white/55">
            AI resume builder for people who want interviews.
          </p>
        </div>
        <nav
          className="flex max-w-full flex-wrap gap-x-8 gap-y-3 sm:gap-x-10"
          aria-label="Footer"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/85 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
