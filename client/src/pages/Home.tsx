import Navbar from "@/components/aioraa/Navbar";
import Hero from "@/components/aioraa/Hero";
import Features from "@/components/aioraa/Features";
import About from "@/components/aioraa/About";
import TechSection from "@/components/aioraa/TechSection";
import Footer from "@/components/aioraa/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30 selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <About />
        <TechSection />
      </main>
      <Footer />
    </div>
  );
}
