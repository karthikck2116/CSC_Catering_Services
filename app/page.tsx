import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { IndianTasteBanner } from "@/components/IndianTasteBanner";
import { MenuShowcase } from "@/components/MenuShowcase";
import { MobileBottomCTA } from "@/components/MobileBottomCTA";
import { Services } from "@/components/Services";
import { TestimonialsEnquiry } from "@/components/TestimonialsEnquiry";
import { TrustStrip } from "@/components/TrustStrip";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <MenuShowcase />
        <IndianTasteBanner />
        <Gallery />
        <TestimonialsEnquiry />
        <FAQ />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileBottomCTA />
    </>
  );
}
