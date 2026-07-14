import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { Programs } from "@/components/home/Programs";
import { Pricing } from "@/components/home/Pricing";
import { Trainers } from "@/components/home/Trainers";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Programs />
        <Pricing />
        <Trainers />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
