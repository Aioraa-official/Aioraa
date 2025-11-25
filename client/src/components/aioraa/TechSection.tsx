import { motion } from "framer-motion";

export default function TechSection() {
  return (
    <section className="py-32 bg-black relative overflow-hidden min-h-[80vh] flex items-center">
      {/* Circuit Background (CSS Pattern) */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
        }} />
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <motion.path 
                d="M0 100 Q 250 50 500 100 T 1000 100" 
                stroke="url(#grad1)" 
                strokeWidth="2" 
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
            />
             <motion.path 
                d="M0 300 Q 250 350 500 300 T 1000 300" 
                stroke="url(#grad2)" 
                strokeWidth="2" 
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
            />
            <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
                    <stop offset="50%" stopColor="#8b5cf6" stopOpacity="1" />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
                    <stop offset="50%" stopColor="#06b6d4" stopOpacity="1" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>
            </defs>
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-900/30 backdrop-blur-md border border-white/5 p-8 rounded-2xl hover:border-purple-500/30 transition-colors duration-500"
            >
                <h3 className="text-2xl font-display font-bold text-white mb-4">Adaptive Learning</h3>
                <p className="text-gray-400 font-tech">
                    Our proprietary algorithms constantly evolve, learning from interaction patterns to optimize performance and anticipate user needs before they arise.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-gray-900/30 backdrop-blur-md border border-white/5 p-8 rounded-2xl hover:border-cyan-500/30 transition-colors duration-500 md:mt-24"
            >
                <h3 className="text-2xl font-display font-bold text-white mb-4">Secure Architecture</h3>
                <p className="text-gray-400 font-tech">
                    Built on a zero-trust framework with end-to-end encryption. Your data exists in a quantum-resistant vault, accessible only by you.
                </p>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
