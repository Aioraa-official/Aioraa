import Navbar from "@/components/aioraa/Navbar";
import Hero from "@/components/aioraa/Hero";
import Features from "@/components/aioraa/Features";
import About from "@/components/aioraa/About";
import TechSection from "@/components/aioraa/TechSection";
import MoreFeatures from "@/components/aioraa/MoreFeatures";
import Footer from "@/components/aioraa/Footer";
import CustomCursor from "@/components/CustomCursor";
import AIBackground from "@/components/aioraa/AIBackground";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 selection:text-white overflow-x-hidden cursor-none">
      <CustomCursor />
      <AIBackground />
      
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Features />
        <MoreFeatures />
        <About />
        <TechSection />
      </main>
      <Footer />
    </div>
  );
}
