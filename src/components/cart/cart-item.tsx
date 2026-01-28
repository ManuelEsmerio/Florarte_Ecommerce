"use client"

import Image from "next/image"
import { Minus, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import type { CartItem } from "@/lib/types"
import { PlaceHolderImages } from "@/lib/placeholder-images"

interface CartItemCardProps {
  item: CartItem
}

export function CartItemCard({ item }: CartItemCardProps) {
  const { updateItemQuantity, removeItem } = useCart()
  const productImage = PlaceHolderImages.find(p => p.id === item.product.images[0])

  const itemTotal =
    (item.product.price + item.variant.priceModifier + item.addons.reduce((acc, addon) => acc + addon.price, 0)) * item.quantity;
  
  return (
    <div className="flex items-start gap-4">
        {productImage && (
            <div className="relative h-24 w-24 overflow-hidden rounded-md">
                <Image
                    src={productImage.imageUrl}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    data-ai-hint={productImage.imageHint}
                />
            </div>
        )}
      <div className="flex-1">
        <div className="flex justify-between">
          <div>
            <h3 className="font-medium">{item.product.name}</h3>
            <p className="text-sm text-muted-foreground">
              {item.variant.value}
            </p>
            {item.addons.length > 0 && (
                <div className="text-sm text-muted-foreground">
                    + {item.addons.map(a => a.name).join(', ')}
                </div>
            )}
          </div>
          <p className="font-medium">${itemTotal.toFixed(2)}</p>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7"
              onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span>{item.quantity}</span>
            <Button
              variant="outline"
              size="icon"
              className="h-7 w-7"
              onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground"
            onClick={() => removeItem(item.id)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
