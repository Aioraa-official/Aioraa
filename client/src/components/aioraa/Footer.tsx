import { Facebook, Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-black pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-t from-purple-900/20 to-transparent blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="mb-8 md:mb-0 text-center md:text-left">
                <h2 className="text-3xl font-display font-bold tracking-tighter text-white mb-2">AIORAA</h2>
                <p className="text-gray-500 text-sm font-tech tracking-widest uppercase">The Aura of AI</p>
            </div>

            <div className="flex gap-6">
                <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors transform hover:scale-110 duration-300">
                    <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors transform hover:scale-110 duration-300">
                    <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors transform hover:scale-110 duration-300">
                    <Github className="w-5 h-5" />
                </a>
            </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <p className="font-tech">© {new Date().getFullYear()} Aioraa. All rights reserved.</p>
            <div className="flex gap-8 mt-4 md:mt-0 font-tech">
                <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
                <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
                <a href="#" className="hover:text-gray-400 transition-colors">Security</a>
            </div>
        </div>
      </div>
    </footer>
  );
}
