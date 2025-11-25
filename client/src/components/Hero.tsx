import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@assets/generated_images/gourmet_restaurant_table_spread_with_steak_and_wine.png";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background z-10" />
        <img
          src={heroImage}
          alt="Gourmet Dining"
          className="w-full h-full object-cover scale-105 animate-in fade-in duration-1000"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-secondary uppercase tracking-[0.3em] text-sm md:text-base font-medium mb-4 block">
            Experience Fine Dining
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
            Taste the <span className="text-primary italic">Extraordinary</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg md:text-xl mb-10 font-light">
            A culinary journey where tradition meets innovation. 
            Immerse yourself in flavors crafted with passion and precision.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-none min-w-[200px]">
              View Menu
            </Button>
            <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 hover:text-white px-8 py-6 text-lg rounded-none min-w-[200px] group">
              Book a Table <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
