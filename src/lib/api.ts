import "server-only";
import { Product, Addon } from './types';
import productsData from './data/products.json';
import addonsData from './data/addons.json';

// Simulate a network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function getProducts(): Promise<Product[]> {
  // In a real app, you'd fetch this from a database or a CMS.
  await delay(50); // Simulate network latency
  return productsData as Product[];
}

export async function getProductById(id: string): Promise<Product | undefined> {
  await delay(50);
  const products = productsData as Product[];
  return products.find(p => p.id === id);
}

export async function getAddons(): Promise<Addon[]> {
  await delay(50);
  return addonsData as Addon[];
}
