import {
  INITIAL_ADDRESSES,
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
} from "@/data/store";

const STORAGE_KEY = "freshcart_state_v2";

/**
 * Centralized API / data-access layer for FreshCart.
 * Phase 1 reads/writes local state & localStorage; Phase 2 can swap these
 * methods to call Next.js Route Handlers / REST / Supabase without touching UI.
 */
export const api = {
  getBootstrapData() {
    return {
      categories: INITIAL_CATEGORIES,
      products: INITIAL_PRODUCTS,
      coupons: INITIAL_COUPONS,
      customers: INITIAL_CUSTOMERS,
      orders: INITIAL_ORDERS,
      addresses: INITIAL_ADDRESSES,
      settings: INITIAL_SETTINGS,
    };
  },

  loadPersistedState() {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  savePersistedState(payload) {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  },

  validateCoupon(codeInput, itemTotal) {
    const normalized = String(codeInput || "").trim().toUpperCase();
    const found = INITIAL_COUPONS.find((c) => c.code === normalized);
    if (!found) {
      return { ok: false, error: "Invalid or expired coupon code." };
    }
    if (itemTotal < found.minOrder) {
      return {
        ok: false,
        error: `Add ₹${found.minOrder - itemTotal} more to unlock ${found.code}`,
        diff: found.minOrder - itemTotal,
        coupon: found,
      };
    }
    return { ok: true, coupon: found };
  },

  checkPincodeAvailability(rawCode, activePincodes) {
    const code = String(rawCode || "").trim();
    if (!/^\d{6}$/.test(code)) {
      return { valid: false, code, error: "Please enter a valid 6-digit pincode." };
    }
    const match = activePincodes.find((p) => p.code === code);
    if (match) {
      return { valid: true, code, area: match.area };
    }
    return {
      valid: false,
      code,
      error: "That pincode isn't in our delivery area yet.",
    };
  },
};
