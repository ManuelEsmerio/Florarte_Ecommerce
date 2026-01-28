"use client";

import { useCart } from "@/hooks/use-cart";
import { CheckoutForm } from "./checkout-form";
import { Summary } from "./summary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export function CheckoutClient() {
    const { cartItems, cartTotal, clearCart } = useCart();
    const router = useRouter();

    if (cartItems.length === 0 && typeof window !== 'undefined') {
        router.push('/');
        return null;
    }
    
    const handleCheckout = () => {
        // In a real app, this would involve payment processing.
        // For this simulation, we'll just clear the cart and redirect.
        clearCart();
        router.push('/checkout/success');
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Shipping Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CheckoutForm onCheckout={handleCheckout} />
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-1">
                <Summary cartItems={cartItems} cartTotal={cartTotal} />
            </div>
        </div>
    );
}
