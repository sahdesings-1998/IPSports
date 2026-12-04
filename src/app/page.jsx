import HeroSection from "@/components/HeroSection";
import ManufacturingBento from "@/components/ManufacturingBento";
import GalleryMarquee from "@/components/GalleryMarquee";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ExperienceSection from "@/components/ExperienceSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import FabricTechSection from "@/components/FabricTechSection";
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
      <ExperienceSection />
      <CaseStudiesSection />
      <FabricTechSection />
      <TestimonialCarousel items={HOME_TESTIMONIALS} />
      <EnquirySection />
    </>
  );
}
