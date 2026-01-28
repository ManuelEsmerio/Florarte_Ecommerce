import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutSuccessPage() {
    const successImage = PlaceHolderImages.find(p => p.id === 'success-icon');
    return (
        <div className="container max-w-2xl mx-auto flex items-center justify-center min-h-[calc(100vh-14rem)] animate-in fade-in duration-500">
            <Card className="w-full text-center p-8">
                <CardHeader>
                    <div className="mx-auto bg-primary/20 rounded-full p-4 w-fit">
                        <CheckCircle2 className="h-12 w-12 text-primary-foreground"/>
                    </div>
                    <CardTitle className="font-headline text-3xl mt-4">Thank you for your order!</CardTitle>
                    <CardDescription className="text-lg">
                        Your order has been placed successfully. A confirmation email has been sent.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {successImage && (
                         <div className="relative w-48 h-48 mx-auto my-4 rounded-full overflow-hidden shadow-lg">
                             <Image 
                                src={successImage.imageUrl} 
                                alt="Order success" 
                                fill
                                className="object-cover"
                                data-ai-hint={successImage.imageHint}
                            />
                         </div>
                    )}
                    <Button asChild className="mt-8" size="lg">
                        <Link href="/">Continue Shopping</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
