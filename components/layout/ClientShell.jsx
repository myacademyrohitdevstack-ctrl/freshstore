"use client";

import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import ToastContainer from "@/components/ui/ToastContainer";
import FlyToCartLayer from "@/components/ui/FlyToCartLayer";

export default function ClientShell({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const isAuthPage = pathname === "/login" || pathname === "/signup";
  const isCheckout = pathname.startsWith("/checkout");
  const isSearchPage = pathname === "/search";
  const isProductDetail = pathname.startsWith("/product/");

  return (
    <MotionConfig reducedMotion="user">
      {!isAdmin && !isAuthPage && !isSearchPage && <Navbar />}
      <main className="min-h-[calc(100dvh-160px)]">{children}</main>
      {!isAdmin && !isAuthPage && !isCheckout && (
        <>
          <Footer />
          {!isProductDetail && <BottomNav />}
        </>
      )}
      <CartDrawer />
      <ToastContainer />
      <FlyToCartLayer />
    </MotionConfig>
  );
}
