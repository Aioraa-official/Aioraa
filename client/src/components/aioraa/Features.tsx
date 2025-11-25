import { motion } from "framer-motion";
import { Brain, Cpu, Network, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Neural Synthesis",
    description: "Advanced neural networks that adapt to your workflow in real-time.",
    icon: Brain,
    color: "text-purple-400",
    gradient: "from-purple-500/20 to-transparent"
  },
  {
    title: "Quantum Processing",
    description: "Leveraging next-gen algorithms for lightning-fast data computation.",
    icon: Cpu,
    color: "text-cyan-400",
    gradient: "from-cyan-500/20 to-transparent"
  },
  {
    title: "Global Connectivity",
    description: "Seamless integration across all your devices and platforms.",
    icon: Network,
    color: "text-blue-400",
    gradient: "from-blue-500/20 to-transparent"
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Features() {
  return (
    <section id="features" className="py-32 bg-black relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/2 -left-1/2 w-[100vw] h-[100vw] bg-gradient-to-br from-purple-500/5 to-transparent rounded-full blur-[100px]"
         />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Intelligence</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto font-tech">
            Powered by state-of-the-art architecture designed for the future.
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="group relative h-full">
                {/* Hover Glow Effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.gradient} rounded-xl opacity-0 group-hover:opacity-100 transition duration-500 blur-md`} />
                
                <Card className="bg-gray-900/50 border-white/5 backdrop-blur-sm h-full relative overflow-hidden group-hover:border-white/10 transition-colors duration-500">
                  <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 ${feature.color} group-hover:scale-110 transition-transform duration-500 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]`}>
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-xl text-white font-display">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 leading-relaxed font-light">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
