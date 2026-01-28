"use client"

import { useCart } from "@/hooks/use-cart"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import type { CartItem } from "@/lib/types"

interface SummaryProps {
    cartItems: CartItem[];
    cartTotal: number;
}

export function Summary({ cartItems, cartTotal }: SummaryProps) {
    const shippingCost = cartTotal > 50 ? 0 : 9.99;
    const taxes = cartTotal * 0.08;
    const total = cartTotal + shippingCost + taxes;

    return (
        <Card className="sticky top-24">
            <CardHeader>
                <CardTitle className="font-headline">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {cartItems.map(item => {
                    const itemImage = PlaceHolderImages.find(p => p.id === item.product.images[0]);
                    return (
                        <div key={item.id} className="flex justify-between items-center text-sm">
                            <div className="flex items-center gap-2">
                                {itemImage && <Image src={itemImage.imageUrl} alt={item.product.name} width={40} height={40} className="rounded" data-ai-hint={itemImage.imageHint}/>}
                                <span>{item.product.name} x {item.quantity}</span>
                            </div>
                            <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                    )
                })}
                </div>
                <Separator />
                <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Taxes</span>
                        <span>${taxes.toFixed(2)}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2">
                <Separator />
                <div className="w-full flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                </div>
            </CardFooter>
        </Card>
    )
}
