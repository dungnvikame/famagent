import type { Metadata } from "next";
import Link from "next/link";
import { AccountNav } from "@/components/account-nav";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./md3.css";
import "./globals.css";
import "./experience.css";
import "./onboarding-agent.css";
import "./landing.css";
import "./onboarding-wizard.css";
import "./app-shell.css";
import "./money.css";
import "./money-frameworks.css";
import "./money-upgrade.css";
import "./money-entry.css";
import "./money-ui.css";
import "./money-plan.css";
import "./money-future.css";
import "./money-due.css";
import "./financial-health.css";
import "./family-page.css";
import "./travel.css";

export const metadata: Metadata = {
  title: "FamAgent | Gia đình vận hành nhẹ nhàng hơn",
  description: "FamAgent nhớ, theo dõi và gợi ý việc cần làm cho gia đình: tiền, mua sắm và những điều dễ quên.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>
    <header className="site-header"><div className="container nav">
      <Link href="/" className="brand"><span className="brand-icon" aria-hidden="true">f.</span> FamAgent</Link>
      {/* Public Top App Bar (landing, onboarding, sign-in). Signed-in pages hide it and use the M3 App Shell. */}
      <nav aria-label="Điều hướng chính"><AccountNav /><Link className="nav-cta" href="/onboarding">Bắt đầu miễn phí</Link></nav>
    </div></header>
    <main>{children}</main>
    <footer className="site-footer"><div className="container"><strong>FamAgent</strong></div></footer>
  </body></html>;
}
