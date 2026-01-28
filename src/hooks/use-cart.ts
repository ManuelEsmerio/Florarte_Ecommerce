"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { CartItem, Product, Variant, Addon } from '@/lib/types';
import { useToast } from "@/hooks/use-toast"

interface CartContextType {
  cartItems: CartItem[];
  addItem: (product: Product, variant: Variant, addons: Addon[], quantity: number) => void;
  removeItem: (itemId: string) => void;
  updateItemQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getItem: (itemId: string) => CartItem | undefined;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('florarte-cart');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
      setCartItems([]);
    }
  }, []);

  const updateLocalStorage = (items: CartItem[]) => {
    try {
      localStorage.setItem('florarte-cart', JSON.stringify(items));
    } catch (error) {
      console.error("Failed to save cart to localStorage", error);
    }
  };
  
  const addItem = useCallback((product: Product, variant: Variant, addons: Addon[], quantity: number) => {
    setCartItems(prevItems => {
      const cartItemId = `${product.id}-${variant.id}-${addons.map(a => a.id).sort().join('-')}`;
      const existingItem = prevItems.find(item => item.id === cartItemId);
      
      let newItems;
      if (existingItem) {
        newItems = prevItems.map(item =>
          item.id === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        const newItem: CartItem = {
          id: cartItemId,
          product,
          variant,
          addons,
          quantity,
        };
        newItems = [...prevItems, newItem];
      }
      
      updateLocalStorage(newItems);
      toast({
          title: "Added to cart",
          description: `${product.name} has been added to your cart.`,
      });
      return newItems;
    });
  }, [toast]);

  const removeItem = useCallback((itemId: string) => {
    setCartItems(prevItems => {
      const newItems = prevItems.filter(item => item.id !== itemId);
      updateLocalStorage(newItems);
      return newItems;
    });
  }, []);

  const updateItemQuantity = useCallback((itemId: string, quantity: number) => {
    setCartItems(prevItems => {
      const newItems = prevItems.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      ).filter(item => item.quantity > 0);
      updateLocalStorage(newItems);
      return newItems;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    updateLocalStorage([]);
  }, []);

  const getItem = useCallback((itemId: string) => {
    return cartItems.find(item => item.id === itemId);
  }, [cartItems]);
  
  const cartTotal = cartItems.reduce((total, item) => {
    const itemBasePrice = item.product.price + item.variant.priceModifier;
    const addonsPrice = item.addons.reduce((acc, addon) => acc + addon.price, 0);
    return total + (itemBasePrice + addonsPrice) * item.quantity;
  }, 0);

  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const value = {
    cartItems,
    addItem,
    removeItem,
    updateItemQuantity,
    clearCart,
    getItem,
    cartTotal,
    itemCount,
  };

  return React.createElement(CartContext.Provider, { value: value }, children);
};
