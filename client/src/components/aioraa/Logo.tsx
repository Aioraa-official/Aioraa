import { motion } from "framer-motion";

export default function Logo({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="logoGradient" x1="100" y1="0" x2="100" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#a855f7" /> {/* Purple */}
          <stop offset="50%" stopColor="#d8b4fe" /> {/* Light Lavender transition */}
          <stop offset="100%" stopColor="#2dd4bf" /> {/* Teal/Mint */}
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      <motion.g 
        initial={{ opacity: 0, pathLength: 0 }}
        animate={{ opacity: 1, pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      >
        {/* Abstract A / Flame Shape */}
        <path 
          d="M100 20 
             C 130 60, 160 80, 160 120 
             C 160 160, 130 180, 100 180 
             C 70 180, 40 160, 40 120 
             C 40 80, 70 60, 100 20 Z" 
          stroke="url(#logoGradient)" 
          strokeWidth="0" 
          fill="none" 
        />
        
        {/* Actual Logo Path Recreation based on visual */}
        {/* Central Pillar */}
        <path d="M100 40 L100 130" stroke="url(#logoGradient)" strokeWidth="8" strokeLinecap="round" />
        
        {/* Side Curves (Flame/Wings) */}
        <path d="M100 40 Q 140 80 140 120" stroke="url(#logoGradient)" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M100 40 Q 60 80 60 120" stroke="url(#logoGradient)" strokeWidth="6" strokeLinecap="round" fill="none" />
        
        {/* Circuit Connections (Bottom) */}
        <circle cx="100" cy="140" r="6" fill="url(#logoGradient)" />
        <path d="M100 140 L100 170" stroke="url(#logoGradient)" strokeWidth="4" />
        <circle cx="100" cy="170" r="4" fill="url(#logoGradient)" />

        <path d="M140 120 L140 150" stroke="url(#logoGradient)" strokeWidth="4" />
        <circle cx="140" cy="150" r="4" fill="url(#logoGradient)" />
        
        <path d="M60 120 L60 150" stroke="url(#logoGradient)" strokeWidth="4" />
        <circle cx="60" cy="150" r="4" fill="url(#logoGradient)" />

        {/* Connecting Lines */}
        <path d="M100 150 L140 150" stroke="url(#logoGradient)" strokeWidth="2" opacity="0.5" />
        <path d="M100 150 L60 150" stroke="url(#logoGradient)" strokeWidth="2" opacity="0.5" />

        {/* Letter A crossbar stylized */}
        <path d="M80 100 L120 100" stroke="url(#logoGradient)" strokeWidth="6" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}
