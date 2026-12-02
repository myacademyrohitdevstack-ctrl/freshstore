"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";
import {
  ORDER_STEPS,
} from "@/data/store";
import { api } from "@/lib/api";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const bootstrap = useMemo(() => api.getBootstrapData(), []);
  const [hydrated, setHydrated] = useState(false);

  // Catalog & Admin-editable state
  const [categories, setCategories] = useState(bootstrap.categories);
  const [products, setProducts] = useState(bootstrap.products);
  const [settings, setSettings] = useState(bootstrap.settings);
  const [customers, setCustomers] = useState(bootstrap.customers);
  const [orders, setOrders] = useState(bootstrap.orders);

  // Customer session state
  const [user, setUser] = useState(null); // { id, name, email, phone, role: 'customer' | 'admin' }
  const [cart, setCart] = useState([
    { productId: "prod-1", unitIndex: 0, qty: 1 },
    { productId: "prod-9", unitIndex: 1, qty: 1 },
  ]);
  const [wishlist, setWishlist] = useState(["prod-2", "prod-7", "prod-13"]);
  const [addresses, setAddresses] = useState(bootstrap.addresses);
  const [selectedPincode, setSelectedPincode] = useState("160055");
  const [pincodeStatus, setPincodeStatus] = useState({
    checked: true,
    valid: true,
    area: "Mohali Sector 65 / Phase 11",
    code: "160055",
  });
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [recentSearches, setRecentSearches] = useState([
    "A2 Milk",
    "Avocado",
    "Sourdough",
    "Honey",
  ]);
  const [notifyList, setNotifyList] = useState([]);

  // UI overlays & micro-feedback
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [flyItems, setFlyItems] = useState([]);
  const [cartBumpKey, setCartBumpKey] = useState(0);

  // Load persisted state on mount via api layer
  useEffect(() => {
    const parsed = api.loadPersistedState();
    if (parsed) {
      if (parsed.categories) setCategories(parsed.categories);
      if (parsed.products) setProducts(parsed.products);
      if (parsed.settings) setSettings(parsed.settings);
      if (parsed.orders) setOrders(parsed.orders);
      if (parsed.user !== undefined) setUser(parsed.user);
      if (parsed.cart) setCart(parsed.cart);
      if (parsed.wishlist) setWishlist(parsed.wishlist);
      if (parsed.addresses) setAddresses(parsed.addresses);
      if (parsed.selectedPincode) setSelectedPincode(parsed.selectedPincode);
      if (parsed.recentSearches) setRecentSearches(parsed.recentSearches);
      if (parsed.appliedCoupon !== undefined) setAppliedCoupon(parsed.appliedCoupon);
    }
    setHydrated(true);
  }, []);

  // Persist key state changes via api layer
  useEffect(() => {
    if (!hydrated) return;
    api.savePersistedState({
      categories,
      products,
      settings,
      orders,
      user,
      cart,
      wishlist,
      addresses,
      selectedPincode,
      recentSearches,
      appliedCoupon,
    });
  }, [
    hydrated,
    categories,
    products,
    settings,
    orders,
    user,
    cart,
    wishlist,
    addresses,
    selectedPincode,
    recentSearches,
    appliedCoupon,
  ]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    ({ message, type = "success", actionLabel, onAction }) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [
        ...prev.slice(-2),
        { id, message, type, actionLabel, onAction },
      ]);
      setTimeout(() => {
        dismissToast(id);
      }, 3100);
    },
    [dismissToast]
  );

  // Trigger fly-to-cart visual arc from source rect
  const triggerFlyToCart = useCallback((image, sourceRect) => {
    if (!sourceRect) return;
    const id = `fly-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
    const targetX = isMobile ? window.innerWidth / 2 : window.innerWidth - 96;
    const targetY = isMobile ? window.innerHeight - 44 : 36;

    setFlyItems((prev) => [
      ...prev,
      {
        id,
        image,
        startX: sourceRect.left + sourceRect.width / 2 - 20,
        startY: sourceRect.top + sourceRect.height / 2 - 20,
        targetX,
        targetY,
      },
    ]);

    setTimeout(() => {
      setFlyItems((prev) => prev.filter((f) => f.id !== id));
    }, 650);
  }, []);

  const addToCart = useCallback(
    (productId, unitIndex = 0, qty = 1, sourceRect = null, silent = false) => {
      const prod = products.find((p) => p.id === productId);
      if (!prod || !prod.inStock) return;

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.unitIndex === unitIndex
        );
        if (idx > -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [...prev, { productId, unitIndex, qty }];
      });

      setCartBumpKey((k) => k + 1);
      if (sourceRect) triggerFlyToCart(prod.image, sourceRect);
      if (!silent) {
        showToast({
          message: `Added ${prod.name} to cart`,
          type: "success",
          actionLabel: "View cart",
          onAction: () => setIsCartOpen(true),
        });
      }
    },
    [products, showToast, triggerFlyToCart]
  );

  const updateCartQty = useCallback((productId, unitIndex, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.unitIndex === unitIndex) {
            return { ...item, qty: item.qty + delta };
          }
          return item;
        })
        .filter((item) => item.qty > 0)
    );
    if (delta > 0) setCartBumpKey((k) => k + 1);
  }, []);

  const removeFromCart = useCallback((productId, unitIndex) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.unitIndex === unitIndex)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, []);

  const getItemQty = useCallback(
    (productId, unitIndex = 0) => {
      const found = cart.find(
        (c) => c.productId === productId && c.unitIndex === unitIndex
      );
      return found ? found.qty : 0;
    },
    [cart]
  );

  const detailedCart = useMemo(() => {
    return cart
      .map((c) => {
        const product = products.find((p) => p.id === c.productId);
        if (!product) return null;
        const unit = product.units[c.unitIndex] || product.units[0];
        return {
          ...c,
          product,
          unit,
          lineTotal: unit.price * c.qty,
          lineMrp: unit.mrp * c.qty,
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartSummary = useMemo(() => {
    const itemCount = detailedCart.reduce((sum, i) => sum + i.qty, 0);
    const itemTotal = detailedCart.reduce((sum, i) => sum + i.lineTotal, 0);
    const mrpTotal = detailedCart.reduce((sum, i) => sum + i.lineMrp, 0);
    const savingsOnMrp = Math.max(0, mrpTotal - itemTotal);
    const threshold = settings.freeDeliveryThreshold || 399;
    const deliveryFee =
      itemTotal === 0 || itemTotal >= threshold ? 0 : settings.deliveryFee || 25;
    const remainingForFree = Math.max(0, threshold - itemTotal);
    const freeProgress = Math.min(100, Math.round((itemTotal / threshold) * 100));

    let couponDiscount = 0;
    if (appliedCoupon && itemTotal >= (appliedCoupon.minOrder || 0)) {
      if (appliedCoupon.discountType === "flat") {
        couponDiscount = appliedCoupon.value;
      } else {
        couponDiscount = Math.min(
          appliedCoupon.maxDiscount || 999,
          Math.round((itemTotal * appliedCoupon.value) / 100)
        );
      }
    }

    const total = Math.max(0, itemTotal + deliveryFee - couponDiscount);

    return {
      itemCount,
      itemTotal,
      mrpTotal,
      savingsOnMrp,
      deliveryFee,
      remainingForFree,
      freeProgress,
      threshold,
      couponDiscount,
      total,
    };
  }, [detailedCart, settings, appliedCoupon]);

  const applyCoupon = useCallback(
    (codeInput) => {
      const res = api.validateCoupon(codeInput, cartSummary.itemTotal);
      if (!res.ok) {
        showToast({
          message: res.error,
          type: res.diff ? "info" : "error",
        });
        return res;
      }
      setAppliedCoupon(res.coupon);
      showToast({
        message: `Coupon ${res.coupon.code} applied!`,
        type: "success",
      });
      return res;
    },
    [cartSummary.itemTotal, showToast]
  );

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      const prod = products.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast({ message: "Removed from wishlist", type: "info" });
          return prev.filter((id) => id !== productId);
        }
        showToast({
          message: prod ? `Saved ${prod.name} to wishlist` : "Saved to wishlist",
          type: "success",
        });
        return [...prev, productId];
      });
    },
    [products, showToast]
  );

  const checkPincode = useCallback(
    (rawCode) => {
      const res = api.checkPincodeAvailability(rawCode, settings.pincodes);
      if (res.valid) {
        setSelectedPincode(res.code);
        setPincodeStatus({
          checked: true,
          valid: true,
          area: res.area,
          code: res.code,
        });
        showToast({
          message: `Great! We deliver to ${res.code} (${res.area})`,
          type: "success",
        });
        return true;
      }
      setPincodeStatus({
        checked: true,
        valid: false,
        area: "",
        code: res.code,
        error: res.error,
      });
      return false;
    },
    [settings.pincodes, showToast]
  );

  const addRecentSearch = useCallback((term) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [
      clean,
      ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase()),
    ].slice(0, 6));
  }, []);

  const removeRecentSearch = useCallback((term) => {
    setRecentSearches((prev) => prev.filter((t) => t !== term));
  }, []);

  const requestNotify = useCallback(
    (productId) => {
      setNotifyList((prev) =>
        prev.includes(productId) ? prev : [...prev, productId]
      );
      showToast({
        message: "We'll notify you as soon as fresh stock arrives!",
        type: "success",
      });
    },
    [showToast]
  );

  // Auth actions
  const login = useCallback(
    ({ name, email, phone, role = "customer" }) => {
      const loggedUser = {
        id: role === "admin" ? "admin-1" : "cust-1",
        name: name || (role === "admin" ? "Store Admin" : "Aarav Sharma"),
        email:
          email ||
          (role === "admin" ? "admin@freshcart.in" : "aarav@freshcart.local"),
        phone: phone || "+91 98765 43210",
        role,
      };
      setUser(loggedUser);
      showToast({
        message:
          role === "admin"
            ? "Signed in to FreshCart Admin"
            : `Welcome back, ${loggedUser.name.split(" ")[0]}!`,
        type: "success",
      });
      return loggedUser;
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast({ message: "Signed out safely", type: "info" });
  }, [showToast]);

  const updateUserProfile = useCallback(
    (updates) => {
      setUser((prev) => (prev ? { ...prev, ...updates } : prev));
      showToast({ message: "Profile updated", type: "success" });
    },
    [showToast]
  );

  // Addresses CRUD
  const addAddress = useCallback(
    (addr) => {
      const newAddr = {
        ...addr,
        id: `addr-${Date.now()}`,
        isDefault: addresses.length === 0 ? true : !!addr.isDefault,
      };
      setAddresses((prev) => {
        const cleared = newAddr.isDefault
          ? prev.map((a) => ({ ...a, isDefault: false }))
          : prev;
        return [newAddr, ...cleared];
      });
      showToast({ message: "Address saved", type: "success" });
      return newAddr;
    },
    [addresses.length, showToast]
  );

  const updateAddress = useCallback(
    (id, updates) => {
      setAddresses((prev) =>
        prev.map((a) => {
          if (a.id === id) return { ...a, ...updates };
          if (updates.isDefault) return { ...a, isDefault: false };
          return a;
        })
      );
      showToast({ message: "Address updated", type: "success" });
    },
    [showToast]
  );

  const deleteAddress = useCallback(
    (id) => {
      setAddresses((prev) => prev.filter((a) => a.id !== id));
      showToast({ message: "Address removed", type: "info" });
    },
    [showToast]
  );

  // Order placement & lifecycle
  const placeOrder = useCallback(
    ({ address, slot, paymentMethod }) => {
      const orderNum = Math.floor(8422 + Math.random() * 500);
      const id = `FC-${orderNum}`;
      const nowTime = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      const newOrder = {
        id,
        createdAt: new Date().toISOString(),
        customerName: address.name || user?.name || "Aarav Sharma",
        customerPhone: address.phone || user?.phone || "+91 98765 43210",
        status: "Placed",
        eta: slot.includes("Express") ? "Arriving in 28 mins" : slot,
        paymentMethod,
        deliveryFee: cartSummary.deliveryFee,
        discount: cartSummary.couponDiscount,
        couponCode: appliedCoupon?.code || null,
        address,
        slot,
        partner: {
          name: "Gurpreet Singh",
          phone: "+91 98140 22319",
          vehicle: "Electric Scooter · PB-65-FC-12",
          rating: 4.9,
        },
        timestamps: {
          Placed: nowTime,
        },
        items: detailedCart.map((item) => ({
          productId: item.productId,
          name: item.product.name,
          unit: item.unit.label,
          price: item.unit.price,
          qty: item.qty,
          image: item.product.image,
        })),
        total: cartSummary.total,
        rating: null,
      };

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return newOrder;
    },
    [user, cartSummary, appliedCoupon, detailedCart, clearCart]
  );

  const updateOrderStatus = useCallback(
    (orderId, newStatus) => {
      const nowTime = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      setOrders((prev) =>
        prev.map((order) => {
          if (order.id !== orderId) return order;
          const nextTimestamps = { ...order.timestamps, [newStatus]: nowTime };
          let nextEta = order.eta;
          if (newStatus === "Confirmed") nextEta = "Confirmed · Preparing basket";
          if (newStatus === "Packed") nextEta = "Packed · Assigning rider";
          if (newStatus === "Out for delivery") nextEta = "Arriving in 12 mins";
          if (newStatus === "Delivered") nextEta = `Delivered at ${nowTime}`;
          if (newStatus === "Cancelled") nextEta = "Order cancelled";
          return {
            ...order,
            status: newStatus,
            eta: nextEta,
            timestamps: nextTimestamps,
          };
        })
      );
      showToast({
        message: `Order ${orderId} marked as ${newStatus}`,
        type: newStatus === "Cancelled" ? "info" : "success",
      });
    },
    [showToast]
  );

  const advanceOrderStatus = useCallback(
    (orderId) => {
      const order = orders.find((o) => o.id === orderId);
      if (!order) return;
      const idx = ORDER_STEPS.findIndex((s) => s.key === order.status);
      if (idx > -1 && idx < ORDER_STEPS.length - 1) {
        updateOrderStatus(orderId, ORDER_STEPS[idx + 1].key);
      }
    },
    [orders, updateOrderStatus]
  );

  const rateOrder = useCallback(
    (orderId, stars) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, rating: stars } : o))
      );
      showToast({
        message: "Thanks for rating your FreshCart delivery!",
        type: "success",
      });
    },
    [showToast]
  );

  const reorderItems = useCallback(
    (order) => {
      let totalQty = 0;
      order.items.forEach((item) => {
        const prod = products.find((p) => p.id === item.productId);
        if (prod && prod.inStock) {
          const unitIdx = Math.max(
            0,
            prod.units.findIndex((u) => u.label === item.unit)
          );
          addToCart(prod.id, unitIdx, item.qty, null, true);
          totalQty += item.qty;
        }
      });
      showToast({
        message: `${totalQty} items added to your cart`,
        type: "success",
        actionLabel: "View cart",
        onAction: () => setIsCartOpen(true),
      });
    },
    [products, addToCart, showToast]
  );

  // Admin CRUD actions
  const upsertProduct = useCallback(
    (productData) => {
      setProducts((prev) => {
        const exists = prev.some((p) => p.id === productData.id);
        if (exists) {
          return prev.map((p) => (p.id === productData.id ? productData : p));
        }
        return [productData, ...prev];
      });
      showToast({
        message: `${productData.name} saved`,
        type: "success",
      });
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast({ message: "Product deleted", type: "info" });
    },
    [showToast]
  );

  const upsertCategory = useCallback(
    (catData) => {
      setCategories((prev) => {
        const exists = prev.some((c) => c.id === catData.id);
        if (exists) {
          return prev.map((c) => (c.id === catData.id ? catData : c));
        }
        return [...prev, catData];
      });
      showToast({ message: `Category "${catData.name}" saved`, type: "success" });
    },
    [showToast]
  );

  const updateSettings = useCallback(
    (nextSettings) => {
      setSettings(nextSettings);
      showToast({ message: "Store settings saved", type: "success" });
    },
    [showToast]
  );

  const value = {
    hydrated,
    categories,
    setCategories,
    products,
    settings,
    customers,
    orders,
    user,
    cart,
    detailedCart,
    cartSummary,
    wishlist,
    addresses,
    selectedPincode,
    pincodeStatus,
    appliedCoupon,
    recentSearches,
    notifyList,
    isCartOpen,
    setIsCartOpen,
    toasts,
    flyItems,
    cartBumpKey,
    showToast,
    dismissToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getItemQty,
    applyCoupon,
    removeCoupon,
    toggleWishlist,
    checkPincode,
    addRecentSearch,
    removeRecentSearch,
    requestNotify,
    login,
    logout,
    updateUserProfile,
    addAddress,
    updateAddress,
    deleteAddress,
    placeOrder,
    updateOrderStatus,
    advanceOrderStatus,
    rateOrder,
    reorderItems,
    upsertProduct,
    deleteProduct,
    upsertCategory,
    updateSettings,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
