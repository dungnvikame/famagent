"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { QuickEntryProvider, useQuickEntry } from "@/components/money/quick-entry";
import { IconFamily, IconHome, IconMoney } from "./nav-icons";
import { useAccount } from "./use-account";

/** Home · Money · Family. Same order on the desktop Navigation Drawer and the phone Navigation Bar. */
export const SECTIONS = [
  { href: "/home", label: "Trang chủ", icon: IconHome, match: /^\/home/ },
  { href: "/money", label: "Tài chính", icon: IconMoney, match: /^\/money/ },
  { href: "/family", label: "Gia đình", icon: IconFamily, match: /^\/(family|travel)/ },
] as const;

/** "Ghi khoản" from any page: M3 Extended FAB in the Navigation Drawer (key N) and M3 FAB on phones. */
function QuickEntryButtons() {
  const { open } = useQuickEntry();
  return <>
    <button type="button" className="app-quick" onClick={open}>
      <span className="app-quick-ic" aria-hidden="true">＋</span>
      <span>Ghi khoản</span>
      <kbd aria-hidden="true">N</kbd>
    </button>
    <button type="button" className="app-fab" onClick={open} aria-label="Ghi khoản">＋</button>
  </>;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return <QuickEntryProvider><AppShellFrame>{children}</AppShellFrame></QuickEntryProvider>;
}

function AppShellFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const account = useAccount();
  const items = SECTIONS.map((section) => {
    const active = section.match.test(pathname);
    const Icon = section.icon;
    return <Link key={section.href} href={section.href} className={active ? "on" : undefined} aria-current={active ? "page" : undefined}>
      <span className="nav-ic" aria-hidden="true"><Icon /></span>
      <span className="nav-label">{section.label}</span>
    </Link>;
  });
  const initial = (account.name ?? account.email ?? "?").trim().charAt(0).toUpperCase();
  return <div className="app-shell">
    <aside className="app-side">
      <Link href="/home" className="app-brand"><span className="app-orb" aria-hidden="true">f.</span>FamAgent</Link>
      <QuickEntryButtons />
      <nav className="app-nav" aria-label="Điều hướng chính">{items}</nav>
      <Link href="/family#account" className="app-me" aria-label="Tài khoản & quyền riêng tư">
        {/* eslint-disable-next-line @next/next/no-img-element -- Google avatar; remote host not whitelisted for next/image */}
        {account.avatarUrl ? <img src={account.avatarUrl} alt="" width={36} height={36} referrerPolicy="no-referrer" /> : <span className="app-me-initial" aria-hidden="true">{account.status === "loading" ? "" : initial}</span>}
        <span><b>{account.status === "member" ? account.name : account.status === "guest" ? "Khách" : account.status === "local" ? "Bản thử" : "…"}</b><small>{account.status === "member" ? "Tài khoản & quyền riêng tư" : account.status === "guest" ? "Chưa đăng nhập" : " "}</small></span>
      </Link>
    </aside>
    <div className="app-main">{children}</div>
    <nav className="app-bottom" aria-label="Điều hướng chính">{items}</nav>
  </div>;
}
