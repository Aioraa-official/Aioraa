import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import ReservationSection from "@/components/ReservationSection";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import { motion, useScroll, useSpring } from "framer-motion";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-white">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[100] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        
        <section id="about" className="py-24 bg-background container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
                <span className="text-secondary uppercase tracking-widest font-medium">Our Story</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-8">Tradition Meets Modernity</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                    Founded in 2024, Crimson & Gold began with a simple vision: to create a dining experience that honors culinary traditions while embracing modern innovation. Our kitchen is a playground where seasonal ingredients are transformed into edible art.
                </p>
                <div className="grid grid-cols-3 gap-8 mt-12 border-t border-b border-border py-8">
                    <div>
                        <span className="block text-3xl font-serif font-bold text-primary">15+</span>
                        <span className="text-sm text-muted-foreground uppercase tracking-widest">Years Experience</span>
                    </div>
                    <div>
                        <span className="block text-3xl font-serif font-bold text-primary">50+</span>
                        <span className="text-sm text-muted-foreground uppercase tracking-widest">Signature Dishes</span>
                    </div>
                    <div>
                        <span className="block text-3xl font-serif font-bold text-primary">4.9</span>
                        <span className="text-sm text-muted-foreground uppercase tracking-widest">Average Rating</span>
                    </div>
                </div>
            </div>
        </section>

        <MenuSection />
        <ReservationSection />
        <Reviews />
      </main>

      <Footer />
    </div>
  );
}
