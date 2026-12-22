"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export interface CartItem {
  id: string;
  variantId?: string; // Shopify variant GID
  variantTitle?: string; // e.g. "Small / Blue"
  lineId?: string; // Shopify Cart line GID
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
}

export interface AppliedDiscount {
  code: string;
  applicable: boolean;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => Promise<void>;
  removeItem: (itemKey: string) => Promise<void>;
  updateQuantity: (itemKey: string, qty: number) => Promise<void>;
  clearCart: () => void;
  createCheckout: () => Promise<string | null>;
  applyDiscountCode: (code: string) => Promise<{ success: boolean; message?: string }>;
  totalCount: number;
  subtotalPrice: number;
  discountAmount: number;
  totalPrice: number;
  appliedDiscounts: AppliedDiscount[];
  checkoutUrl: string | null;
  isShopify: boolean;
  isLoading: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function matchesCartItem(item: CartItem, key: string): boolean {
  return (item.variantId && item.variantId === key) || item.id === key;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartId, setCartId] = useState<string | null>(null);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [isShopify, setIsShopify] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [appliedDiscounts, setAppliedDiscounts] = useState<AppliedDiscount[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const applyShopifyCartResponse = useCallback((cart: any) => {
    if (!cart) return;
    setIsShopify(true);
    setCartId(cart.id || null);
    setCheckoutUrl(cart.checkoutUrl || null);

    const allocations = cart.discountAllocations || [];
    const totalDiscount = allocations.reduce(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (sum: number, alloc: any) => sum + (parseFloat(alloc?.discountedAmount?.amount || "0") || 0),
      0
    );
    setDiscountAmount(totalDiscount);
    setAppliedDiscounts(Array.isArray(cart.discountCodes) ? cart.discountCodes : []);

    const lines = cart.lines?.edges || [];
    setItems((prev) =>
      prev.map((item) => {
        const matchedLine = lines.find(
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (edge: any) =>
            edge.node.merchandise?.id === item.variantId ||
            edge.node.merchandise?.id === item.id
        );
        return matchedLine ? { ...item, lineId: matchedLine.node.id } : item;
      })
    );
  }, []);

  const fetchShopifyCart = useCallback(
    async (cId: string) => {
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "get", cartId: cId }),
        });
        const data = await res.json();
        if (data.success && data.isShopify && data.cart) {
          applyShopifyCartResponse(data.cart);
        } else if (data.success && !data.isShopify) {
          setIsShopify(false);
          setCheckoutUrl(null);
        } else {
          // Stale or expired Shopify cart
          setCartId(null);
          setCheckoutUrl(null);
          localStorage.removeItem("bhaya_shopify_cart_id");
        }
      } catch (err) {
        console.warn("Could not sync with Shopify cart:", err);
      }
    },
    [applyShopifyCartResponse]
  );

  // Initialize cart from localStorage and check server-side Shopify availability
  useEffect(() => {
    try {
      const savedItems = localStorage.getItem("bhaya_cart");
      if (savedItems) {
        setItems(JSON.parse(savedItems));
      }
      const savedCartId = localStorage.getItem("bhaya_shopify_cart_id");
      if (savedCartId) {
        setCartId(savedCartId);
        fetchShopifyCart(savedCartId);
      } else {
        fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "status" }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.success && data.isShopify) {
              setIsShopify(true);
            }
          })
          .catch(() => {});
      }
    } catch (e) {
      console.error("Failed to load cart from storage", e);
    }
    setIsLoaded(true);
  }, [fetchShopifyCart]);

  // Persist items & cartId to localStorage
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem("bhaya_cart", JSON.stringify(items));
        if (cartId) {
          localStorage.setItem("bhaya_shopify_cart_id", cartId);
        } else {
          localStorage.removeItem("bhaya_shopify_cart_id");
        }
      } catch (e) {
        console.error("Failed to save cart to storage", e);
      }
    }
  }, [items, cartId, isLoaded]);

  const addItem = async (product: Omit<CartItem, "quantity">, qty = 1) => {
    setIsLoading(true);

    const matchFn = (item: CartItem) => {
      if (product.variantId && item.variantId) {
        return item.variantId === product.variantId;
      }
      return item.id === product.id;
    };

    setItems((prev) => {
      const existing = prev.find(matchFn);
      if (existing) {
        return prev.map((item) =>
          matchFn(item) ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });

    try {
      const merchandiseId =
        product.variantId ||
        (product.id.startsWith("gid://shopify/") ? product.id : null);

      if (merchandiseId) {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "add",
            cartId,
            lines: [{ merchandiseId, quantity: qty }],
          }),
        });
        const data = await res.json();
        if (data.success && data.isShopify && data.cart) {
          applyShopifyCartResponse(data.cart);
        } else if (data.success && !data.isShopify) {
          setIsShopify(false);
        }
      }
    } catch (e) {
      console.warn("Shopify cart add fallback to local state:", e);
    } finally {
      setIsLoading(false);
    }
  };

  const removeItem = async (itemKey: string) => {
    const itemToRemove = items.find((i) => matchesCartItem(i, itemKey));
    setItems((prev) => prev.filter((item) => !matchesCartItem(item, itemKey)));

    const lineIdToRemove = itemToRemove?.lineId;
    if (isShopify && cartId && lineIdToRemove) {
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "remove",
            cartId,
            lineIds: [lineIdToRemove],
          }),
        });
        const data = await res.json();
        if (data.success && data.cart) {
          applyShopifyCartResponse(data.cart);
        }
      } catch (e) {
        console.warn("Shopify cart remove error:", e);
      }
    }
  };

  const updateQuantity = async (itemKey: string, qty: number) => {
    if (qty <= 0) {
      await removeItem(itemKey);
      return;
    }

    const itemToUpdate = items.find((i) => matchesCartItem(i, itemKey));
    setItems((prev) =>
      prev.map((item) =>
        matchesCartItem(item, itemKey) ? { ...item, quantity: qty } : item
      )
    );

    if (isShopify && cartId && itemToUpdate?.lineId) {
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "update",
            cartId,
            lines: [{ id: itemToUpdate.lineId, quantity: qty }],
          }),
        });
        const data = await res.json();
        if (data.success && data.cart) {
          applyShopifyCartResponse(data.cart);
        }
      } catch (e) {
        console.warn("Shopify cart update error:", e);
      }
    }
  };

  const applyDiscountCode = async (
    code: string
  ): Promise<{ success: boolean; message?: string }> => {
    const trimmed = code.trim();
    if (!trimmed) {
      return { success: false, message: "Please enter a discount code." };
    }
    if (!isShopify || !cartId) {
      return {
        success: false,
        message: "Discount codes apply automatically once Shopify Checkout is connected.",
      };
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "discount",
          cartId,
          discountCodes: [trimmed],
        }),
      });
      const data = await res.json();
      if (data.success && data.cart) {
        applyShopifyCartResponse(data.cart);
        const applied = (data.cart.discountCodes || []).find(
          (d: AppliedDiscount) => d.code.toLowerCase() === trimmed.toLowerCase()
        );
        if (applied && !applied.applicable) {
          return { success: false, message: "This discount code is not valid for the current cart." };
        }
        return { success: true };
      }
      return {
        success: false,
        message: data.userErrors?.[0]?.message || data.error || "Could not apply discount code.",
      };
    } catch {
      return { success: false, message: "Failed to apply discount code." };
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = () => {
    setItems([]);
    setCartId(null);
    setCheckoutUrl(null);
    setDiscountAmount(0);
    setAppliedDiscounts([]);
    localStorage.removeItem("bhaya_cart");
    localStorage.removeItem("bhaya_shopify_cart_id");
  };

  const createCheckout = async (): Promise<string | null> => {
    if (checkoutUrl) return checkoutUrl;
    if (items.length === 0) return null;

    setIsLoading(true);
    try {
      const lines = items
        .filter((i) => i.variantId || i.id.startsWith("gid://shopify/"))
        .map((i) => ({
          merchandiseId: (i.variantId || i.id) as string,
          quantity: i.quantity,
        }));

      if (lines.length > 0) {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "create", lines }),
        });
        const data = await res.json();
        if (data.success && data.isShopify && data.cart?.checkoutUrl) {
          applyShopifyCartResponse(data.cart);
          return data.cart.checkoutUrl;
        }
      }
    } catch (e) {
      console.warn("Failed to create Shopify checkout URL:", e);
    } finally {
      setIsLoading(false);
    }
    return null;
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalPrice = Math.max(0, subtotalPrice - discountAmount);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        createCheckout,
        applyDiscountCode,
        totalCount,
        subtotalPrice,
        discountAmount,
        totalPrice,
        appliedDiscounts,
        checkoutUrl,
        isShopify,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
