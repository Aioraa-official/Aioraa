import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/gourmet_restaurant_table_spread_with_steak_and_wine.png"; // Placeholder re-use, ideally generate new abstract tech image

export default function About() {
  return (
    <section id="about" className="py-32 bg-black relative">
      {/* Gradient Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-cyan-500 rounded-2xl opacity-20 rotate-6 blur-xl" />
              <div className="relative h-full bg-gray-900/80 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm flex items-center justify-center p-12">
                 {/* Abstract Logo Representation */}
                 <div className="relative w-40 h-40">
                    <div className="absolute inset-0 border-2 border-purple-500/30 rounded-full animate-[spin_10s_linear_infinite]" />
                    <div className="absolute inset-4 border-2 border-cyan-500/30 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-5xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">A</span>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">
              Redefining <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Digital Consciousness</span>
            </h2>
            
            <div className="space-y-6 text-gray-400 font-light text-lg">
              <p>
                Aioraa represents the convergence of aesthetic elegance and computational power. We are not just building AI; we are crafting the aura of intelligence.
              </p>
              <p>
                Our systems are designed to feel intuitive, organic, and deeply integrated into the fabric of your digital life. Experience the silence of true power.
              </p>
            </div>

            <div className="pt-8 flex gap-12 border-t border-white/10">
              <div>
                <h4 className="text-3xl font-bold text-white font-display">99.9%</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-tech mt-1">Uptime</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white font-display">0.01ms</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-tech mt-1">Latency</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white font-display">∞</h4>
                <p className="text-sm text-gray-500 uppercase tracking-wider font-tech mt-1">Scale</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
