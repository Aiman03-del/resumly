import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/templates", label: "Templates" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="no-print bg-[#10132e] text-white">
      <div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-8 px-5 py-9 sm:px-8 lg:px-12">
        <div>
          <Link href="/" className="text-lg font-extrabold tracking-tight">
            Resumly
          </Link>
          <p className="mt-1 text-sm text-white/55">
            AI resume builder for people who want interviews.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-12 gap-y-3" aria-label="Footer">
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
