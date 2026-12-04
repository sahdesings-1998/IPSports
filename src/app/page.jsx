import HeroSection from "@/components/HeroSection";
import ManufacturingBento from "@/components/ManufacturingBento";
import GalleryMarquee from "@/components/GalleryMarquee";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import FabricTechSection from "@/components/FabricTechSection";
import KitConfigurator3D from "@/components/KitConfigurator3D";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import EnquirySection from "@/components/EnquirySection";
import { HOME_TESTIMONIALS } from "@/data/ipsports";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ManufacturingBento />
      <GalleryMarquee />
      <CapabilitiesSection />
      <FabricTechSection />
      <KitConfigurator3D />
      <TestimonialCarousel items={HOME_TESTIMONIALS} />
      <EnquirySection />
    </>
  );
}
