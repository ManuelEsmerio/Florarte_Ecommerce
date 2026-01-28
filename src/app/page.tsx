import { getProducts } from '@/lib/api';
import { ProductGrid } from '@/components/products/product-grid';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default async function Home() {
  const products = await getProducts();
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');

  return (
    <div className="flex flex-col animate-in fade-in duration-500">
      <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold">
            Artfully Crafted Bouquets
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Experience the beauty of nature with our handcrafted floral arrangements. Perfect for any occasion.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="#products">Shop Now</Link>
          </Button>
        </div>
      </section>

      <section id="products" className="w-full max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">Our Collections</h2>
          <p className="mt-2 text-muted-foreground text-lg">Handpicked and arranged with love</p>
        </div>
        <ProductGrid products={products} />
      </section>
    </div>
  );
}
