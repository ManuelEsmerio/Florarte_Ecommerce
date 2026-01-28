"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useCart } from '@/hooks/use-cart';
import type { Product, Addon, Variant } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, ShoppingCart } from 'lucide-react';

interface ProductDetailsClientProps {
  product: Product;
  addons: Addon[];
}

export function ProductDetailsClient({ product, addons: allAddons }: ProductDetailsClientProps) {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<Variant>(
    product.variants.find(v => v.id === product.defaultVariant) || product.variants[0]
  );
  const [selectedAddons, setSelectedAddons] = useState<Addon[]>([]);
  const [quantity, setQuantity] = useState(1);

  const handleAddonToggle = (addon: Addon) => {
    setSelectedAddons(prev =>
      prev.some(a => a.id === addon.id)
        ? prev.filter(a => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const calculateTotalPrice = () => {
    const basePrice = product.price;
    const variantPrice = selectedVariant.priceModifier;
    const addonsPrice = selectedAddons.reduce((acc, addon) => acc + addon.price, 0);
    return (basePrice + variantPrice + addonsPrice) * quantity;
  };

  const handleAddToCart = () => {
    addItem(product, selectedVariant, selectedAddons, quantity);
  };

  const productImage = PlaceHolderImages.find(p => p.id === product.images[0]);

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
      <div className="aspect-square relative w-full overflow-hidden rounded-lg shadow-lg">
        {productImage && (
            <Image
                src={productImage.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                data-ai-hint={productImage.imageHint}
            />
        )}
      </div>
      <div className="flex flex-col">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">{product.name}</h1>
        <p className="mt-2 text-muted-foreground text-lg">{product.longDescription}</p>

        <Separator className="my-6" />

        <div className="space-y-6">
          {product.variants.length > 1 && (
            <div>
              <Label className="text-lg font-medium">{product.variants[0].name}</Label>
              <RadioGroup
                value={selectedVariant.id}
                onValueChange={(id) => setSelectedVariant(product.variants.find(v => v.id === id)!)}
                className="mt-2 flex gap-4"
              >
                {product.variants.map(variant => (
                  <div key={variant.id} className="flex items-center">
                    <RadioGroupItem value={variant.id} id={variant.id} className="peer sr-only" />
                    <Label
                      htmlFor={variant.id}
                      className="flex cursor-pointer flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                    >
                      <span>{variant.value}</span>
                      {variant.priceModifier > 0 && (
                        <span className="text-sm text-muted-foreground">(+${variant.priceModifier.toFixed(2)})</span>
                      )}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          <div>
            <Label className="text-lg font-medium">Add something extra</Label>
            <div className="mt-2 grid grid-cols-2 gap-4">
              {allAddons.map(addon => {
                const addonImage = PlaceHolderImages.find(p => p.id === addon.image);
                return (
                  <div
                    key={addon.id}
                    className="flex items-center space-x-3 rounded-md border p-3"
                  >
                    <Checkbox
                      id={addon.id}
                      onCheckedChange={() => handleAddonToggle(addon)}
                    />
                     {addonImage && <Image src={addonImage.imageUrl} alt={addon.name} width={40} height={40} className="rounded-md object-cover" data-ai-hint={addonImage.imageHint}/>}
                    <div className="grid gap-1.5 leading-none">
                      <label htmlFor={addon.id} className="font-medium cursor-pointer">
                        {addon.name}
                      </label>
                      <p className="text-sm text-muted-foreground">+${addon.price.toFixed(2)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus className="h-4 w-4"/></Button>
                <span className="w-10 text-center font-bold text-lg">{quantity}</span>
                <Button variant="outline" size="icon" onClick={() => setQuantity(q => q + 1)}><Plus className="h-4 w-4"/></Button>
            </div>
            <div className="sm:ml-auto flex flex-col items-end">
                <p className="text-sm text-muted-foreground">Total Price</p>
                <p className="text-3xl font-bold font-headline">${calculateTotalPrice().toFixed(2)}</p>
            </div>
        </div>

        <Button size="lg" className="mt-6 w-full" onClick={handleAddToCart}>
          <ShoppingCart className="mr-2 h-5 w-5" />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
