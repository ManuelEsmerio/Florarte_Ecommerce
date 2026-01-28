"use client"

import { useCart } from "@/hooks/use-cart"
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { CartItemCard } from "./cart-item"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"

export function CartSheet() {
  const { cartItems, cartTotal, itemCount } = useCart()

  return (
    <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
      <SheetHeader className="px-6">
        <SheetTitle>My Cart ({itemCount})</SheetTitle>
      </SheetHeader>
      <Separator />
      {cartItems.length > 0 ? (
        <>
          <ScrollArea className="flex-1">
            <div className="flex flex-col gap-4 p-6">
              {cartItems.map(item => (
                <CartItemCard key={item.id} item={item} />
              ))}
            </div>
          </ScrollArea>
          <SheetFooter className="bg-background p-6 pt-4">
            <div className="w-full space-y-4">
              <Separator />
              <div className="flex justify-between text-base font-medium text-foreground">
                <p>Subtotal</p>
                <p>${cartTotal.toFixed(2)}</p>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Shipping and taxes calculated at checkout.
              </p>
              <SheetClose asChild>
                <Button asChild className="w-full" size="lg">
                  <Link href="/checkout">Checkout</Link>
                </Button>
              </SheetClose>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center gap-4">
          <ShoppingBag className="h-24 w-24 text-muted" />
          <p className="text-muted-foreground">Your cart is empty.</p>
          <SheetClose asChild>
            <Button asChild variant="outline">
              <Link href="/#products">Continue Shopping</Link>
            </Button>
          </SheetClose>
        </div>
      )}
    </SheetContent>
  )
}
