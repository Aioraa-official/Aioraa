import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Globe, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer id="footer" className="bg-black pt-32 pb-10 border-t border-white/5 relative overflow-hidden">
        {/* Deep Background Glow */}
        <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-purple-900/10 via-black to-black pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
            
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-8">
                <div>
                    <h2 className="text-4xl font-display font-bold text-white mb-2">AIORAA</h2>
                    <p className="text-teal-400/80 text-sm font-tech tracking-widest uppercase">The Aura of AI</p>
                </div>
                <p className="text-gray-400 max-w-md leading-relaxed font-light">
                    Pioneering the next frontier of digital consciousness. We build systems that don't just compute—they understand, adapt, and evolve with you.
                </p>
                <div className="flex gap-4 pt-4">
                    <Button variant="outline" className="rounded-full border-white/10 hover:bg-white/5 hover:border-purple-500/50 text-white transition-all">
                        Get in touch
                    </Button>
                </div>
            </div>

            {/* Links Column 1 */}
            <div className="md:col-span-2 space-y-6">
                <h4 className="text-white font-bold font-display text-lg">Platform</h4>
                <ul className="space-y-4 text-gray-500 font-tech text-sm">
                    <li><a href="#" className="hover:text-purple-400 transition-colors">Neural Engine</a></li>
                    <li><a href="#" className="hover:text-purple-400 transition-colors">Quantum Core</a></li>
                    <li><a href="#" className="hover:text-purple-400 transition-colors">Data Synthesis</a></li>
                    <li><a href="#" className="hover:text-purple-400 transition-colors">Security</a></li>
                </ul>
            </div>

            {/* Links Column 2 */}
            <div className="md:col-span-2 space-y-6">
                <h4 className="text-white font-bold font-display text-lg">Company</h4>
                <ul className="space-y-4 text-gray-500 font-tech text-sm">
                    <li><a href="#" className="hover:text-teal-400 transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-teal-400 transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-teal-400 transition-colors">Research</a></li>
                    <li><a href="#" className="hover:text-teal-400 transition-colors">Press</a></li>
                </ul>
            </div>

            {/* Newsletter / Unique Functionality */}
            <div className="md:col-span-3 space-y-6">
                <h4 className="text-white font-bold font-display text-lg">Stay Connected</h4>
                <div className="relative group">
                    <input 
                        type="email" 
                        placeholder="Enter your email" 
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500/50 transition-colors font-tech text-sm"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-purple-600/20 hover:bg-purple-600/40 rounded-md text-purple-400 transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600 font-tech">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Encrypted & Secure</span>
                </div>
            </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-600 font-tech">
            <p>© {new Date().getFullYear()} Aioraa Inc. All rights reserved.</p>
            <div className="flex items-center gap-8">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <div className="flex items-center gap-2 text-gray-700">
                    <Globe className="w-3 h-3" />
                    <span>Global Systems Active</span>
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
}
