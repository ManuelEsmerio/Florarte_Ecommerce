import Link from "next/link"
import { Sparkles } from "lucide-react"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Sparkles className="h-6 w-6 text-primary-foreground/80" />
      <span className="text-xl font-headline font-bold text-foreground">
        Florarte
      </span>
    </Link>
  )
}
