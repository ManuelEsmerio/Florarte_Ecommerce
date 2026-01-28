import { getProductById, getAddons } from '@/lib/api';
import { notFound } from 'next/navigation';
import { ProductDetailsClient } from '@/components/products/product-details-client';

type ProductPageProps = {
  params: {
    id: string;
  };
};

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductById(params.id);
  const addons = await getAddons();

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-in fade-in duration-500">
      <ProductDetailsClient product={product} addons={addons} />
    </div>
  );
}

export async function generateStaticParams() {
    const products = await getProductById(''); // Hack to get all products in this setup
    if (!Array.isArray(products)) return [];
    return products.map((product) => ({
        id: product.id,
    }));
}
