"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { CartItem, CurrencyCode, PricingMode, Product, ProductVariant } from "@/types/store";

interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  pricingMode: PricingMode;
  currency: CurrencyCode;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  toast: ToastMessage | null;
  setPricingMode: (mode: PricingMode) => void;
  setCurrency: (currency: CurrencyCode) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateCartQty: (cartKey: string, quantity: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
  getEffectiveUnitPriceInr: (item: CartItem) => number;
  cartCount: number;
  cartRetailSubtotalInr: number;
  cartEffectiveSubtotalInr: number;
  cartSavingsInr: number;
  formatPrice: (amountInr: number) => string;
  showToast: (title: string, subtitle?: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_CART_KEY = "chamunda_cart_v1";
const STORAGE_WISHLIST_KEY = "chamunda_wishlist_v1";
const STORAGE_MODE_KEY = "chamunda_pricing_mode_v1";
const STORE_CHANGE_EVENT = "chamunda-store-change";
const INR_PER_USD = 85;

const EMPTY_CART_JSON = "[]";
const EMPTY_WISHLIST_JSON = "[]";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_CHANGE_EVENT, callback);
  };
}

function readStorageRaw(key: string, fallback: string): string {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorageRaw(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
    window.dispatchEvent(new Event(STORE_CHANGE_EVENT));
  } catch {
    // Ignore storage errors in private browsing
  }
}

export function getTierUnitPriceInr(
  baseRetailInr: number,
  quantity: number,
  tiers: { minQty: number; discountPercent: number }[]
): number {
  const sorted = [...tiers].sort((a, b) => b.minQty - a.minQty);
  const matched = sorted.find((t) => quantity >= t.minQty);
  if (!matched) return baseRetailInr;
  return Math.round(baseRetailInr * (1 - matched.discountPercent / 100));
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const cartRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorageRaw(STORAGE_CART_KEY, EMPTY_CART_JSON),
    () => EMPTY_CART_JSON
  );

  const wishlistRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorageRaw(STORAGE_WISHLIST_KEY, EMPTY_WISHLIST_JSON),
    () => EMPTY_WISHLIST_JSON
  );

  const modeRaw = useSyncExternalStore(
    subscribeStorage,
    () => readStorageRaw(STORAGE_MODE_KEY, "retail"),
    () => "retail"
  );

  const cart = useMemo<CartItem[]>(() => {
    try {
      const parsed = JSON.parse(cartRaw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [cartRaw]);

  const wishlist = useMemo<string[]>(() => {
    try {
      const parsed = JSON.parse(wishlistRaw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [wishlistRaw]);

  const pricingMode: PricingMode = modeRaw === "wholesale" ? "wholesale" : "retail";

  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const setPricingMode = useCallback((mode: PricingMode) => {
    writeStorageRaw(STORAGE_MODE_KEY, mode);
  }, []);

  const showToast = useCallback((title: string, subtitle?: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    const id = Date.now();
    setToast({ id, title, subtitle });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
      toastTimerRef.current = null;
    }, 3400);
  }, []);

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      const cartKey = `${product.id}__${variant.id}`;
      const unitRetailPriceInr = product.retailPriceInr + variant.priceDeltaInr;
      const primaryImage = product.images[0]?.src ?? "/images/products/silver-chain-01.jpg";

      let latestCart: CartItem[] = [];
      try {
        const parsed = JSON.parse(readStorageRaw(STORAGE_CART_KEY, EMPTY_CART_JSON));
        if (Array.isArray(parsed)) latestCart = parsed;
      } catch {
        latestCart = [];
      }

      const existing = latestCart.find((item) => item.cartKey === cartKey);
      const nextCart = existing
        ? latestCart.map((item) =>
            item.cartKey === cartKey ? { ...item, quantity: item.quantity + quantity } : item
          )
        : [
            ...latestCart,
            {
              cartKey,
              productId: product.id,
              slug: product.slug,
              name: product.name,
              sku: product.sku,
              image: primaryImage,
              variantId: variant.id,
              variantLabel: variant.label,
              unitRetailPriceInr,
              wholesaleTiers: product.wholesaleTiers,
              quantity,
            },
          ];

      writeStorageRaw(STORAGE_CART_KEY, JSON.stringify(nextCart));
      showToast("Added to Chamunda Bag", `${product.name} (${variant.label}) × ${quantity}`);
      setIsCartOpen(true);
    },
    [showToast]
  );

  const removeFromCart = useCallback((cartKey: string) => {
    let latestCart: CartItem[] = [];
    try {
      const parsed = JSON.parse(readStorageRaw(STORAGE_CART_KEY, EMPTY_CART_JSON));
      if (Array.isArray(parsed)) latestCart = parsed;
    } catch {
      latestCart = [];
    }
    const nextCart = latestCart.filter((item) => item.cartKey !== cartKey);
    writeStorageRaw(STORAGE_CART_KEY, JSON.stringify(nextCart));
  }, []);

  const updateCartQty = useCallback(
    (cartKey: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(cartKey);
        return;
      }
      let latestCart: CartItem[] = [];
      try {
        const parsed = JSON.parse(readStorageRaw(STORAGE_CART_KEY, EMPTY_CART_JSON));
        if (Array.isArray(parsed)) latestCart = parsed;
      } catch {
        latestCart = [];
      }
      const nextCart = latestCart.map((item) =>
        item.cartKey === cartKey ? { ...item, quantity } : item
      );
      writeStorageRaw(STORAGE_CART_KEY, JSON.stringify(nextCart));
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    writeStorageRaw(STORAGE_CART_KEY, EMPTY_CART_JSON);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      const exists = wishlist.includes(productId);
      const next = exists
        ? wishlist.filter((id) => id !== productId)
        : [...wishlist, productId];
      writeStorageRaw(STORAGE_WISHLIST_KEY, JSON.stringify(next));
      showToast(
        exists ? "Removed from Saved Pieces" : "Saved to Wishlist",
        productName ?? "Your Chamunda curated selection"
      );
    },
    [wishlist, showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const getEffectiveUnitPriceInr = useCallback(
    (item: CartItem) =>
      getTierUnitPriceInr(item.unitRetailPriceInr, item.quantity, item.wholesaleTiers),
    []
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartRetailSubtotalInr = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitRetailPriceInr * item.quantity, 0),
    [cart]
  );

  const cartEffectiveSubtotalInr = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + getEffectiveUnitPriceInr(item) * item.quantity,
        0
      ),
    [cart, getEffectiveUnitPriceInr]
  );

  const cartSavingsInr = Math.max(0, cartRetailSubtotalInr - cartEffectiveSubtotalInr);

  const formatPrice = useCallback(
    (amountInr: number) => {
      if (currency === "USD") {
        const usd = Math.max(1, Math.round(amountInr / INR_PER_USD));
        return new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format(usd);
      }
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(amountInr);
    },
    [currency]
  );

  const contextValue = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      pricingMode,
      currency,
      isCartOpen,
      isWishlistOpen,
      isSearchOpen,
      toast,
      setPricingMode,
      setCurrency,
      setIsCartOpen,
      setIsWishlistOpen,
      setIsSearchOpen,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      getEffectiveUnitPriceInr,
      cartCount,
      cartRetailSubtotalInr,
      cartEffectiveSubtotalInr,
      cartSavingsInr,
      formatPrice,
      showToast,
    }),
    [
      cart,
      wishlist,
      pricingMode,
      currency,
      isCartOpen,
      isWishlistOpen,
      isSearchOpen,
      toast,
      setPricingMode,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      getEffectiveUnitPriceInr,
      cartCount,
      cartRetailSubtotalInr,
      cartEffectiveSubtotalInr,
      cartSavingsInr,
      formatPrice,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
