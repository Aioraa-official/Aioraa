import { motion } from "framer-motion";
import { Brain, Database, Cpu, Globe, Zap, Lock } from "lucide-react";

const additionalFeatures = [
    {
        icon: Zap,
        title: "Real-time Synapse",
        desc: "Instantaneous data transmission across neural pathways."
    },
    {
        icon: Lock,
        title: "Zero-Knowledge Proof",
        desc: "Identity verification without exposing underlying data."
    },
    {
        icon: Database,
        title: "Liquid Storage",
        desc: "Adaptive data structures that evolve with your usage."
    }
];

export default function MoreFeatures() {
    return (
        <section className="py-32 bg-black relative">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Large Unique Container */}
                    <div className="lg:col-span-2 bg-gray-900/20 border border-white/5 rounded-3xl p-8 md:p-12 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="relative z-10">
                            <h3 className="text-3xl font-display font-bold text-white mb-6">Autonomous Evolution</h3>
                            <p className="text-gray-400 text-lg leading-relaxed font-light max-w-2xl">
                                Unlike traditional static models, Aioraa creates a digital twin of your operational logic. It self-corrects, optimizes, and suggests improvements proactively.
                            </p>
                            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="bg-black/40 rounded-xl p-6 border border-white/5">
                                    <h4 className="text-teal-400 font-bold mb-2 font-tech">Self-Healing Code</h4>
                                    <p className="text-gray-500 text-sm">Detects and patches vulnerabilities instantly.</p>
                                </div>
                                <div className="bg-black/40 rounded-xl p-6 border border-white/5">
                                    <h4 className="text-purple-400 font-bold mb-2 font-tech">Predictive Scaling</h4>
                                    <p className="text-gray-500 text-sm">Allocates resources before demand spikes.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Side Stacked Containers */}
                    <div className="flex flex-col gap-8">
                         {additionalFeatures.map((feat, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex-1 bg-gray-900/20 border border-white/5 rounded-2xl p-6 hover:bg-white/5 transition-colors group"
                            >
                                <feat.icon className="w-8 h-8 text-gray-600 group-hover:text-white transition-colors mb-4" />
                                <h4 className="text-white font-bold mb-2">{feat.title}</h4>
                                <p className="text-gray-500 text-sm">{feat.desc}</p>
                            </motion.div>
                         ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
