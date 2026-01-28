export type Variant = {
  id: string;
  name: string;
  value: string;
  priceModifier: number;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  images: string[];
  variants: Variant[];
  defaultVariant: string;
};

export type Addon = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export type CartItem = {
  id: string;
  product: Product;
  quantity: number;
  variant: Variant;
  addons: Addon[];
};
