import Link from "next/link"
import { Logo } from "@/components/logo"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {currentYear} Florarte. All rights reserved.
          </p>
        </div>
        <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm text-muted-foreground">
          <Link href="/legal/terms" className="hover:text-foreground">Terms & Conditions</Link>
          <Link href="/legal/privacy" className="hover:text-foreground">Privacy Policy</Link>
          <Link href="/legal/notice" className="hover:text-foreground">Legal Notice</Link>
        </nav>
      </div>
    </footer>
  )
}
