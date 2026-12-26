"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";

export interface CartItem {
  id: string;
  variantId?: string; // Storefront variant ID when connected
  variantTitle?: string; // e.g. "Small / Blue"
  lineId?: string; // Storefront Cart line ID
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
  discountType?: "percentage" | "fixed" | "free_shipping";
  discountValue?: number;
  freeShipping?: boolean;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => Promise<void>;
  removeItem: (itemKey: string) => Promise<void>;
  updateQuantity: (itemKey: string, qty: number) => Promise<void>;
  clearCart: () => void;
  createCheckout: () => Promise<string | null>;
  applyDiscountCode: (
    code: string,
    lang?: "en" | "hi"
  ) => Promise<{ success: boolean; message?: string; freeShipping?: boolean; discountAmount?: number }>;
  removeDiscountCode: () => Promise<void>;
  totalCount: number;
  subtotalPrice: number;
  discountAmount: number;
  freeShipping: boolean;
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
  const [freeShipping, setFreeShipping] = useState(false);
  const [appliedDiscounts, setAppliedDiscounts] = useState<AppliedDiscount[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const itemsRef = useRef<CartItem[]>([]);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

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
    setFreeShipping(false);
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

  const revalidateLocalCoupon = useCallback(
    async (code: string, currentItems: CartItem[]) => {
      if (!code || currentItems.length === 0) {
        setDiscountAmount(0);
        setFreeShipping(false);
        setAppliedDiscounts([]);
        localStorage.removeItem("bhaya_coupon_code");
        return;
      }

      try {
        const res = await fetch("/api/coupons/validate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            code,
            items: currentItems.map((i) => ({
              id: i.id,
              slug: i.slug,
              quantity: i.quantity,
            })),
          }),
        });
        const data = await res.json();
        if (res.ok && data.success && data.valid) {
          setDiscountAmount(Number(data.discountAmount) || 0);
          setFreeShipping(Boolean(data.freeShipping));
          setAppliedDiscounts([
            {
              code: data.code,
              applicable: true,
              discountType: data.discountType,
              discountValue: data.discountValue,
              freeShipping: Boolean(data.freeShipping),
            },
          ]);
        } else {
          setDiscountAmount(0);
          setFreeShipping(false);
          setAppliedDiscounts([]);
          localStorage.removeItem("bhaya_coupon_code");
        }
      } catch {
        // Keep silent on background revalidation error
      }
    },
    []
  );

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
          setCartId(null);
          setCheckoutUrl(null);
          localStorage.removeItem("bhaya_shopify_cart_id");
        }
      } catch (err) {
        console.warn("Could not sync remote cart:", err);
      }
    },
    [applyShopifyCartResponse]
  );

  // Initialize cart from localStorage and check server-side commerce status
  useEffect(() => {
    try {
      let parsedItems: CartItem[] = [];
      const savedItems = localStorage.getItem("bhaya_cart");
      if (savedItems) {
        parsedItems = JSON.parse(savedItems);
        setItems(parsedItems);
      }
      const savedCartId = localStorage.getItem("bhaya_shopify_cart_id");
      const savedCoupon = localStorage.getItem("bhaya_coupon_code");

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
            } else if (savedCoupon && parsedItems.length > 0) {
              revalidateLocalCoupon(savedCoupon, parsedItems);
            }
          })
          .catch(() => {
            if (savedCoupon && parsedItems.length > 0) {
              revalidateLocalCoupon(savedCoupon, parsedItems);
            }
          });
      }
    } catch (e) {
      console.error("Failed to load cart from storage", e);
    }
    setIsLoaded(true);
  }, [fetchShopifyCart, revalidateLocalCoupon]);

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

  // Keep local coupon discount strictly synchronized when cart items change
  useEffect(() => {
    if (!isLoaded || isShopify) return;
    const activeCode = appliedDiscounts[0]?.code;
    if (!activeCode) return;
    revalidateLocalCoupon(activeCode, items);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, isLoaded, isShopify]);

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
      console.warn("Cart add fallback to local state:", e);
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
        console.warn("Cart remove error:", e);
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
        console.warn("Cart update error:", e);
      }
    }
  };

  const applyDiscountCode = async (
    code: string,
    lang: "en" | "hi" = "en"
  ): Promise<{ success: boolean; message?: string; freeShipping?: boolean; discountAmount?: number }> => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      return {
        success: false,
        message: lang === "hi" ? "कृपया कूपन कोड डालें।" : "Please enter a coupon code.",
      };
    }

    // Prevent stacking multiple incompatible coupons
    if (appliedDiscounts.length > 0) {
      const existingCode = appliedDiscounts[0].code;
      if (existingCode.toUpperCase() === trimmed) {
        return {
          success: false,
          message:
            lang === "hi"
              ? `कूपन "${existingCode}" पहले से लगा हुआ है।`
              : `Coupon "${existingCode}" is already applied.`,
        };
      }
      return {
        success: false,
        message:
          lang === "hi"
            ? `एक बार में सिर्फ एक ही कूपन लगाया जा सकता है। नया कूपन लगाने के लिए पहले "${existingCode}" हटाएं।`
            : `Only one coupon can be used per order. Remove "${existingCode}" first to apply a different coupon.`,
      };
    }

    setIsLoading(true);
    try {
      // 1. Live Storefront Cart API discount when connected
      if (isShopify && cartId) {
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
            return {
              success: false,
              message:
                lang === "hi"
                  ? "यह कूपन कोड आपके कार्ट पर लागू नहीं होता।"
                  : "This coupon code is not valid for your current cart.",
            };
          }
          return { success: true };
        }
        return {
          success: false,
          message:
            data.userErrors?.[0]?.message ||
            data.error ||
            (lang === "hi" ? "कूपन कोड लागू नहीं हो सका।" : "Could not apply coupon code."),
        };
      }

      // 2. Server-side coupon validation API (never trusts client-side prices/totals)
      const currentItems = itemsRef.current;
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: trimmed,
          items: currentItems.map((i) => ({
            id: i.id,
            slug: i.slug,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.valid) {
        const verifiedDiscount = Number(data.discountAmount) || 0;
        const verifiedFreeShipping = Boolean(data.freeShipping);
        setDiscountAmount(verifiedDiscount);
        setFreeShipping(verifiedFreeShipping);
        setAppliedDiscounts([
          {
            code: data.code,
            applicable: true,
            discountType: data.discountType,
            discountValue: data.discountValue,
            freeShipping: verifiedFreeShipping,
          },
        ]);
        localStorage.setItem("bhaya_coupon_code", data.code);
        return {
          success: true,
          discountAmount: verifiedDiscount,
          freeShipping: verifiedFreeShipping,
        };
      }

      return {
        success: false,
        message:
          lang === "hi"
            ? data.errorHi || data.error || "यह कूपन कोड मान्य नहीं है।"
            : data.error || "Invalid coupon code.",
      };
    } catch {
      return {
        success: false,
        message:
          lang === "hi"
            ? "अभी यह सेवा उपलब्ध नहीं है। कृपया थोड़ी देर बाद फिर कोशिश करें।"
            : "Unable to verify coupon right now. Please try again.",
      };
    } finally {
      setIsLoading(false);
    }
  };

  const removeDiscountCode = async () => {
    setIsLoading(true);
    try {
      if (isShopify && cartId) {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "discount",
            cartId,
            discountCodes: [],
          }),
        });
        const data = await res.json();
        if (data.success && data.cart) {
          applyShopifyCartResponse(data.cart);
        }
      }
    } catch (e) {
      console.warn("Remove discount error:", e);
    } finally {
      setDiscountAmount(0);
      setFreeShipping(false);
      setAppliedDiscounts([]);
      localStorage.removeItem("bhaya_coupon_code");
      setIsLoading(false);
    }
  };

  const clearCart = () => {
    setItems([]);
    setCartId(null);
    setCheckoutUrl(null);
    setDiscountAmount(0);
    setFreeShipping(false);
    setAppliedDiscounts([]);
    localStorage.removeItem("bhaya_cart");
    localStorage.removeItem("bhaya_shopify_cart_id");
    localStorage.removeItem("bhaya_coupon_code");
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
      console.warn("Failed to create checkout URL:", e);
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
        removeDiscountCode,
        totalCount,
        subtotalPrice,
        discountAmount,
        freeShipping,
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
