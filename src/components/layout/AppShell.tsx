import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { BottomNav } from "./BottomNav";
import { MiniCartBar } from "./MiniCartBar";
import { Footer } from "./Footer";
import { Toaster } from "@/components/ui/Toaster";
import { CartDrawer } from "@/features/cart/CartDrawer";
import { ReplaceDialog } from "@/features/cart/ReplaceDialog";
import { AuthSheet } from "@/features/auth/AuthSheet";
import { CitySheet } from "@/features/location/CitySheet";
import { CustomizeSheet } from "@/features/menu/CustomizeSheet";
import { Skeleton } from "@/components/ui/Skeleton";
import { CraveItLiveOfferPopup } from "@/components/LiveOfferBannerAndPopup";

function PageFallback() {
  return (
    <div className="mx-auto max-w-page space-y-6 px-gutter py-10" aria-busy>
      <Skeleton className="h-12 w-2/3 max-w-lg" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

const PAGE_TITLES: Record<string, string> = {
  "/": "Bawaal Foods | Bhookh lagi hai? Bawaal ho jayega",
  "/offers": "Offers & Coupons | Bawaal Foods",
  "/about": "About Us | Bawaal Foods",
  "/help": "Help & FAQ | Bawaal Foods",
  "/contact": "Contact Us | Bawaal Foods",
  "/search": "Search | Bawaal Foods",
  "/orders": "Your Orders | Bawaal Foods",
  "/favorites": "Favourites | Bawaal Foods",
  "/profile": "Profile | Bawaal Foods",
  "/checkout": "Checkout | Bawaal Foods",
  "/login": "Sign In | Bawaal Foods",
  "/register": "Create Account | Bawaal Foods",
};

export function AppShell() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!pathname.startsWith("/restaurant/")) {
      document.title = PAGE_TITLES[pathname] ?? "Bawaal Foods";
    }
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:text-cream">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MiniCartBar />
      <BottomNav />
      <CartDrawer />
      <CustomizeSheet />
      <ReplaceDialog />
      <AuthSheet />
      <CitySheet />
      <CraveItLiveOfferPopup />
      <Toaster />
    </div>
  );
}
