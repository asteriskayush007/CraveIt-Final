import { lazy } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { AppShell } from "@/components/layout/AppShell";

const Home = lazy(() => import("@/pages/Home"));
const RestaurantPage = lazy(() => import("@/pages/RestaurantPage"));
const SearchPage = lazy(() => import("@/pages/SearchPage"));
const OffersPage = lazy(() => import("@/pages/OffersPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const HelpPage = lazy(() => import("@/pages/HelpPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const CheckoutPage = lazy(() => import("@/pages/CheckoutPage"));
const TrackingPage = lazy(() => import("@/pages/TrackingPage"));
const OrdersPage = lazy(() => import("@/pages/OrdersPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));
const FavoritesPage = lazy(() => import("@/pages/FavoritesPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HashRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<Home />} />
            <Route path="restaurant/:id" element={<RestaurantPage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="offers" element={<OffersPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="help" element={<HelpPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="order/:id" element={<TrackingPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="favorites" element={<FavoritesPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </MotionConfig>
  );
}
