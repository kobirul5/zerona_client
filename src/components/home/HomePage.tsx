import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import MotionProvider from "./motion/MotionProvider";
import Hero from "./Hero";
import SignatureCollections from "./SignatureCollections";
import FeaturedCraft from "./FeaturedCraft";
import NewSeason from "./NewSeason";
import FeaturedShowcase from "./FeaturedShowcase";
import Materials from "./Materials";
import InteriorGallery from "./InteriorGallery";
import BrandShowcase from "./BrandShowcase";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="min-h-screen bg-white text-[#1A1A1A]">
        <Navbar variant="transparent" />
        <main>
          <Hero />
          <SignatureCollections />
          <FeaturedCraft />
          <NewSeason />
          <FeaturedShowcase />
          <Materials />
          <InteriorGallery />
          <BrandShowcase />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
