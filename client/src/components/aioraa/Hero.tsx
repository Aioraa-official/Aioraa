import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/aioraa/Logo";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-transparent">
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center">
        
        {/* Logo Mark (Recreated SVG) */}
        <motion.div
          initial={{ scale: 0, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "backOut" }}
          className="mb-8 relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center"
        >
            {/* Glow behind logo */}
            <div className="absolute inset-0 bg-purple-500/20 blur-[60px] rounded-full animate-pulse" />
            <Logo className="w-full h-full drop-shadow-[0_0_25px_rgba(168,85,247,0.4)]" />
        </motion.div>

        {/* Text Branding */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
          className="mb-2 relative"
        >
          <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight text-white drop-shadow-2xl">
            Aioraa
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-xl md:text-2xl text-gray-400 font-light tracking-[0.2em] uppercase mb-10"
        >
          The Aura of AI
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col md:flex-row gap-6"
        >
          <Button 
            size="lg" 
            className="bg-transparent border border-teal-400/30 hover:border-purple-500/50 text-white rounded-full px-10 py-7 text-lg backdrop-blur-sm transition-all duration-500 group relative overflow-hidden shadow-[0_0_20px_rgba(45,212,191,0.1)] hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600/10 to-teal-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative flex items-center gap-2">
              Discover Intelligence <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500/50"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-purple-500/50 to-transparent" />
      </motion.div>
    </section>
  );
}
