import Link from "next/link"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { CartIcon } from "@/components/cart/cart-icon"

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#products", label: "Shop" },
    // { href: "/about", label: "About" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
            <Logo />
        </div>

        <nav className="flex items-center gap-6 text-sm">
            {navLinks.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                    {link.label}
                </Link>
            ))}
        </nav>
        
        <div className="flex flex-1 items-center justify-end gap-2">
            <CartIcon />
        </div>
      </div>
    </header>
  )
}
