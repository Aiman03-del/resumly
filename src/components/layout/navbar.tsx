"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, LogOut, Menu, Settings, User as UserIcon, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

const NAV_LINKS = [
  { href: "/templates", label: "Templates" },
  { href: "/features", label: "Features" },
  { href: "/ats-checker", label: "ATS Checker" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

const menuItemClass =
  "px-2.5 py-2 gap-2 text-sm cursor-pointer text-foreground/70 focus:bg-muted focus:text-foreground transition-colors";

export function Navbar() {
  const [supabase] = useState(createClient);
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const refreshUser = () => supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      setLoading(false);
    });

    refreshUser();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    window.addEventListener("resumly-auth-changed", refreshUser);

    return () => {
      listener.subscription.unsubscribe();
      window.removeEventListener("resumly-auth-changed", refreshUser);
    };
  }, [supabase]);

  async function handleLogout() {
    setMenuOpen(false);
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  const displayName =
    (typeof user?.user_metadata?.full_name === "string" ? user.user_metadata.full_name.trim() : "") ||
    user?.email?.split("@")[0] ||
    "User";

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkClass = (href: string) =>
    `text-[15px] transition-colors ${isActive(href) ? "text-[#10132e] font-bold" : "text-slate-500 hover:text-[#10132e]"}`;

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#eadfce] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1300px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-10">
          <Link href="/" aria-label="Resumly home" className="group flex items-center gap-2.5">
            <Image
              src="/Resumly.png"
              alt=""
              width={40}
              height={40}
              priority
              className="size-10 object-contain transition duration-300 ease-out group-hover:-rotate-3 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100"
            />
            <span className="text-[22px] font-extrabold tracking-tight text-[#10132e]">Resumly</span>
            <span className="hidden rounded-full bg-[#f6e8d2] px-3 py-1 text-xs font-extrabold text-[#d92335] sm:inline-flex">AI ✦</span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {loading ? (
            <div className="w-40 h-8" />
          ) : user ? (
            <>
              <Link href="/builder/new" className="hidden rounded-full bg-[#10132e] px-6 py-3.5 text-[15px] font-bold text-white shadow-lg transition hover:-translate-y-0.5 sm:block">
                New Resume →
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <button
                      type="button"
                      aria-label="User menu"
                      className="flex items-center justify-center size-9 rounded-full border border-border bg-background text-foreground/70 hover:text-foreground hover:bg-muted aria-expanded:bg-muted aria-expanded:text-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                      <UserIcon size={18} />
                    </button>
                  }
                />

                <DropdownMenuContent align="end" sideOffset={8} className="w-64">
                  <DropdownMenuItem
                    render={<Link href="/account" />}
                    className="flex-col items-start gap-0 px-2.5 py-2 cursor-pointer focus:bg-muted transition-colors"
                  >
                    <span className="text-sm font-medium text-foreground truncate max-w-full">{displayName}</span>
                    <span className="text-xs text-foreground/60 truncate max-w-full">{user.email}</span>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem render={<Link href="/dashboard" />} className={menuItemClass}>
                    <LayoutDashboard size={15} /> Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link href="/settings" />} className={menuItemClass}>
                    <Settings size={15} /> Settings
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    variant="destructive"
                    onClick={handleLogout}
                    className="px-2.5 py-2 gap-2 text-sm cursor-pointer transition-colors"
                  >
                    <LogOut size={15} /> Log Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden text-[15px] font-bold text-[#10132e] transition hover:text-[#d92335] sm:block">
                Sign in
              </Link>
              <Link href="/signup" className="hidden rounded-full bg-[#10132e] px-7 py-3.5 text-[15px] font-bold text-white shadow-lg transition hover:-translate-y-0.5 sm:block">
                Start free →
              </Link>
            </>
          )}

          <button onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle menu" aria-expanded={menuOpen} className="-mr-1.5 p-1.5 text-[#10132e] lg:hidden">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#eadfce] bg-white lg:hidden">
          <nav className="mx-auto flex max-w-[1300px] flex-col px-5 py-3 sm:px-8">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={`py-2.5 ${linkClass(link.href)}`}>
                {link.label}
              </Link>
            ))}

            <div className="mt-2 pt-3 border-t border-border flex flex-col gap-1">
              {user ? (
                <>
                  <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="py-2.5 text-sm text-foreground/70">Dashboard</Link>
                  <Link href="/builder/new" onClick={() => setMenuOpen(false)} className="py-2.5 text-sm text-foreground/70">New Resume</Link>
                  <Link href="/settings" onClick={() => setMenuOpen(false)} className="py-2.5 text-sm text-foreground/70">Settings</Link>
                  <button onClick={handleLogout} className="py-2.5 text-sm text-left text-red-500">Log Out</button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMenuOpen(false)} className="py-2.5 text-sm text-foreground/70">Sign In</Link>
                  <Link href="/signup" onClick={() => setMenuOpen(false)} className="py-2.5 text-sm text-foreground/70">Sign Up</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
