import { Hero } from "@/features/home/Hero";
import { CategoryRail } from "@/features/home/CategoryRail";
import { OfferCarousel } from "@/features/home/OfferCarousel";
import { RestaurantGrid } from "@/features/home/RestaurantGrid";
import { CraveItLiveOfferBanner } from "@/components/LiveOfferBannerAndPopup";

export default function Home() {
  return (
    <>
      <Hero />
      <CraveItLiveOfferBanner />
      <CategoryRail />
      <OfferCarousel />
      <RestaurantGrid />
    </>
  );
}
