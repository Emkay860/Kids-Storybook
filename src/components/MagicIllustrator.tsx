import React from "react";
import { motion } from "motion/react";

interface MagicIllustratorProps {
  key?: string;
  protagonistType: string;
  genre: string;
  tone?: string;
  isLoading?: boolean;
}

export default function MagicIllustrator({ protagonistType, genre, tone = "whimsical", isLoading = false }: MagicIllustratorProps) {
  const normType = protagonistType.toLowerCase();
  const normGenre = genre.toLowerCase();

  // Choose colors based on the theme/genre
  let bgGradient = "from-emerald-100 to-teal-50";
  if (normGenre.includes("space") || normGenre.includes("cosmic")) {
    bgGradient = "from-indigo-950 via-purple-900 to-indigo-900";
  } else if (normGenre.includes("sea") || normGenre.includes("underwater") || normGenre.includes("reef")) {
    bgGradient = "from-cyan-950 via-blue-900 to-cyan-900";
  } else if (normGenre.includes("rainbow") || normGenre.includes("valley")) {
    bgGradient = "from-amber-500 via-pink-400 to-purple-500";
  } else if (normGenre.includes("castle") || normGenre.includes("cloud")) {
    bgGradient = "from-blue-200 via-indigo-100 to-purple-100";
  } else if (normGenre.includes("forest") || normGenre.includes("whispering")) {
    bgGradient = "from-emerald-950 via-teal-900 to-green-900";
  }

  // Draw background elements based on genre
  const renderBackgroundElements = () => {
    if (normGenre.includes("space") || normGenre.includes("cosmic")) {
      return (
        <>
          {/* Twinkling Stars */}
          {[...Array(12)].map((_, i) => (
            <motion.circle
              key={i}
              cx={`${10 + i * 8}%`}
              cy={`${15 + (i % 3) * 20}%`}
              r={2 + (i % 2)}
              fill="#fff"
              opacity={0.8}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ repeat: Infinity, duration: 1.5 + i, delay: i * 0.2 }}
            />
          ))}
          {/* A glowing planet */}
          <motion.circle
            cx="80%"
            cy="25%"
            r="30"
            fill="url(#planetGrad)"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          />
        </>
      );
    }

    if (normGenre.includes("sea") || normGenre.includes("underwater") || normGenre.includes("reef")) {
      return (
        <>
          {/* Animated seaweed */}
          {[...Array(6)].map((_, i) => (
            <motion.path
              key={i}
              d={`M ${50 + i * 60} 300 Q ${55 + i * 60} 200 ${50 + i * 60} 100 T ${52 + i * 60} 0`}
              stroke="#0f766e"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              opacity="0.3"
              animate={{
                d: [
                  `M ${50 + i * 60} 300 Q ${45 + i * 60} 180 ${50 + i * 60} 100 T ${47 + i * 60} 0`,
                  `M ${50 + i * 60} 300 Q ${60 + i * 60} 220 ${50 + i * 60} 100 T ${57 + i * 60} 0`,
                  `M ${50 + i * 60} 300 Q ${45 + i * 60} 180 ${50 + i * 60} 100 T ${47 + i * 60} 0`
                ]
              }}
              transition={{ repeat: Infinity, duration: 4 + i, ease: "easeInOut" }}
            />
          ))}
          {/* Floating Bubble particles */}
          {[...Array(8)].map((_, i) => (
            <motion.circle
              key={i}
              cx={`${15 + i * 11}%`}
              cy="250"
              r={3 + (i % 4) * 2}
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.5"
              opacity="0.6"
              animate={{
                y: [-20, -220],
                x: [0, (i % 2 === 0 ? 15 : -15), 0],
                opacity: [0.6, 0.9, 0]
              }}
              transition={{ repeat: Infinity, duration: 3 + i, delay: i * 0.4 }}
            />
          ))}
        </>
      );
    }

    if (normGenre.includes("forest") || normGenre.includes("whispering")) {
      return (
        <>
          {/* Warm Forest Trees (Geometric silhouettes) */}
          <path d="M 40 300 L 90 120 L 140 300 Z" fill="#064e3b" opacity="0.4" />
          <path d="M 300 300 L 360 140 L 420 300 Z" fill="#065f46" opacity="0.3" />
          <path d="M 80 300 L 160 100 L 240 300 Z" fill="#022c22" opacity="0.5" />
          {/* Glowworms/Fireflies */}
          {[...Array(6)].map((_, i) => (
            <motion.circle
              key={i}
              cx={`${20 + i * 13}%`}
              cy={`${40 + (i % 2) * 30}%`}
              r="4"
              fill="#fef08a"
              animate={{
                scale: [0.6, 1.4, 0.6],
                opacity: [0.3, 1, 0.3],
                y: [0, (i % 2 === 0 ? 10 : -10), 0]
              }}
              transition={{ repeat: Infinity, duration: 2 + i * 0.5, ease: "easeInOut" }}
            />
          ))}
        </>
      );
    }

    // Default Rainbow Valley elements
    return (
      <>
        {/* Soft floating clouds */}
        <motion.g
          animate={{ x: [-20, 20, -20] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        >
          <ellipse cx="60" cy="50" rx="35" ry="20" fill="#fff" opacity="0.8" />
          <ellipse cx="90" cy="60" rx="25" ry="15" fill="#fff" opacity="0.8" />
        </motion.g>
        <motion.g
          animate={{ x: [15, -15, 15] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        >
          <ellipse cx="340" cy="80" rx="40" ry="25" fill="#fff" opacity="0.7" />
          <ellipse cx="310" cy="90" rx="30" ry="18" fill="#fff" opacity="0.7" />
        </motion.g>
        {/* Colorful magic rainbow arch */}
        <path d="M 50 300 A 180 180 0 0 1 350 300" stroke="#f43f5e" strokeWidth="8" fill="none" opacity="0.15" />
        <path d="M 60 300 A 170 170 0 0 1 340 300" stroke="#f59e0b" strokeWidth="8" fill="none" opacity="0.15" />
        <path d="M 70 300 A 160 160 0 0 1 330 300" stroke="#10b981" strokeWidth="8" fill="none" opacity="0.15" />
        <path d="M 80 300 A 150 150 0 0 1 320 300" stroke="#3b82f6" strokeWidth="8" fill="none" opacity="0.15" />
      </>
    );
  };

  // Draw actual main protagonist in a playful cartoon design
  const renderProtagonist = () => {
    const isDarkBg = normGenre.includes("space") || normGenre.includes("sea") || normGenre.includes("forest");
    const strokeColor = isDarkBg ? "#e2e8f0" : "#1e293b";
    const bodyColor = isDarkBg ? "#38bdf8" : "#f97316";

    // Standard floating animation
    const floatAnim = {
      y: [0, -12, 0],
      rotate: [-1, 2, -1]
    };

    if (normType.includes("dragon")) {
      return (
        <motion.g animate={floatAnim} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}>
          {/* Tail */}
          <path d="M 130 180 Q 95 210 110 235 Q 120 245 130 230" stroke={strokeColor} strokeWidth="4" fill="#10b981" />
          <polygon points="105 215, 100 210, 110 205" fill="#ef4444" />
          {/* Wings */}
          <motion.path 
            d="M 140 160 Q 90 120 120 160 Z" 
            stroke={strokeColor} 
            strokeWidth="3" 
            fill="#34d399" 
            animate={{ rotate: [-8, 8, -8] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          />
          {/* Main green body */}
          <circle cx="180" cy="180" r="45" stroke={strokeColor} strokeWidth="4" fill="#059669" />
          {/* Snout and smile */}
          <ellipse cx="215" cy="185" rx="20" ry="15" stroke={strokeColor} strokeWidth="3" fill="#34d399" />
          <path d="M 210 185 Q 220 195 230 180" stroke={strokeColor} strokeWidth="3" fill="none" />
          {/* Nostril */}
          <circle cx="225" cy="180" r="2.5" fill={strokeColor} />
          {/* Cute Eyes holding big happiness */}
          <circle cx="190" cy="165" r="10" stroke={strokeColor} strokeWidth="3" fill="#fff" />
          <motion.circle 
            cx="192" 
            cy="165" 
            r="4" 
            fill="#000" 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 4 }}
          />
          {/* Shiny magic spot on belly */}
          <ellipse cx="168" cy="190" rx="14" ry="20" fill="#a7f3d0" />
        </motion.g>
      );
    }

    if (normType.includes("robot")) {
      return (
        <motion.g animate={floatAnim} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
          {/* Floating mechanical flare */}
          <ellipse cx="200" cy="245" rx="16" ry="6" fill="#06b6d4" opacity="0.7" />
          <motion.ellipse 
            cx="200" 
            cy="245" 
            rx="26" 
            ry="10" 
            fill="none" 
            stroke="#22d3ee" 
            strokeWidth="2" 
            animate={{ scale: [0.8, 1.4, 0.8], opacity: [1, 0, 1] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
          {/* Arms */}
          <line x1="140" y1="180" x2="110" y2="200" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
          <line x1="260" y1="180" x2="290" y2="200" stroke={strokeColor} strokeWidth="5" strokeLinecap="round" />
          {/* Hands */}
          <circle cx="106" cy="202" r="6" fill="#f43f5e" />
          <circle cx="294" cy="202" r="6" fill="#f43f5e" />
          {/* Body */}
          <rect x="150" y="150" width="100" height="75" rx="15" stroke={strokeColor} strokeWidth="4" fill="#a1a1aa" />
          {/* Interactive Screen */}
          <rect x="165" y="165" width="70" height="45" rx="8" stroke={strokeColor} strokeWidth="2" fill="#0f172a" />
          {/* Heart beating on Screen */}
          <motion.polygon 
            points="200 175, 208 185, 204 195, 196 195, 192 185" 
            fill="#ec4899" 
            animate={{ scale: [0.9, 1.2, 0.9] }} 
            transition={{ repeat: Infinity, duration: 0.8 }}
          />
          {/* Neck */}
          <rect x="187" y="132" width="26" height="20" rx="3" stroke={strokeColor} strokeWidth="4" fill="#71717a" />
          {/* Head */}
          <rect x="160" y="75" width="80" height="60" rx="12" stroke={strokeColor} strokeWidth="4" fill="#d4d4d8" />
          {/* Glowing Eyes */}
          <circle cx="185" cy="105" r="9" stroke={strokeColor} strokeWidth="3" fill="#22d3ee" />
          <circle cx="215" cy="105" r="9" stroke={strokeColor} strokeWidth="3" fill="#22d3ee" />
          {/* Smile indicator */}
          <path d="M 190 122 Q 200 130 210 122" stroke={strokeColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Antenna */}
          <line x1="200" y1="75" x2="200" y2="50" stroke={strokeColor} strokeWidth="4" />
          <motion.circle 
            cx="200" 
            cy="47" 
            r="8" 
            fill="#e11d48" 
            animate={{ opacity: [0.4, 1, 0.4] }} 
            transition={{ repeat: Infinity, duration: 1 }}
          />
        </motion.g>
      );
    }

    if (normType.includes("bunny") || normType.includes("rabbit")) {
      return (
        <motion.g animate={floatAnim} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}>
          {/* Ears */}
          <motion.ellipse 
            cx="175" 
            cy="70" 
            rx="12" 
            ry="45" 
            stroke={strokeColor} 
            strokeWidth="4" 
            fill="#fff" 
            transform="rotate(-15 175 70)\" 
            animate={{ rotate: [-20, -10, -20] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
          <motion.ellipse 
            cx="225" 
            cy="70" 
            rx="12" 
            ry="45" 
            stroke={strokeColor} 
            strokeWidth="4" 
            fill="#fff" 
            transform="rotate(15 225 70)\" 
            animate={{ rotate: [20, 10, 20] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.3, ease: "easeInOut" }}
          />
          {/* Ear inside pinks */}
          <ellipse cx="175" cy="75" rx="6" ry="30" fill="#fbcfe8" transform="rotate(-15 175 75)" />
          <ellipse cx="225" cy="75" rx="6" ry="30" fill="#fbcfe8" transform="rotate(15 225 75)" />

          {/* Fluffy white Body */}
          <ellipse cx="200" cy="205" rx="45" ry="40" stroke={strokeColor} strokeWidth="4" fill="#f3f4f6" />
          {/* Head */}
          <circle cx="200" cy="130" r="40" stroke={strokeColor} strokeWidth="4" fill="#fff" />
          {/* Nose & Whiskers */}
          <polygon points="195 135, 205 135, 200 140" fill="#ec4899" />
          <line x1="180" y1="138" x2="160" y2="135" stroke={strokeColor} strokeWidth="2" />
          <line x1="180" y1="143" x2="158" y2="148" stroke={strokeColor} strokeWidth="2" />
          <line x1="220" y1="138" x2="240" y2="135" stroke={strokeColor} strokeWidth="2" />
          <line x1="220" y1="143" x2="242" y2="148" stroke={strokeColor} strokeWidth="2" />
          {/* Happy closed eyes */}
          <path d="M 175 125 Q 185 118 190 125" stroke={strokeColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 210 125 Q 215 118 225 125" stroke={strokeColor} strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Rosy cheeks */}
          <circle cx="170" cy="138" r="7" fill="#fbcfe8" opacity="0.8" />
          <circle cx="230" cy="138" r="7" fill="#fbcfe8" opacity="0.8" />
          {/* Hugging paws */}
          <ellipse cx="175" cy="190" rx="10" ry="15" stroke={strokeColor} strokeWidth="3" fill="#fff" transform="rotate(20 175 190)" />
          <ellipse cx="225" cy="190" rx="10" ry="15" stroke={strokeColor} strokeWidth="3" fill="#fff" transform="rotate(-20 225 190)" />
        </motion.g>
      );
    }

    if (normType.includes("squirrel")) {
      return (
        <motion.g animate={floatAnim} transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}>
          {/* Big Fluffy Tail */}
          <path d="M 160 215 Q 110 230 115 160 Q 120 110 160 145 C 135 150 140 195 160 215" stroke={strokeColor} strokeWidth="4" fill="#d97706" />
          {/* Body */}
          <ellipse cx="200" cy="195" rx="35" ry="42" stroke={strokeColor} strokeWidth="4" fill="#b45309" />
          {/* Cream tummy */}
          <ellipse cx="200" cy="202" rx="16" ry="24" fill="#fef3c7" />
          {/* Squirrel Head */}
          <circle cx="200" cy="125" r="32" stroke={strokeColor} strokeWidth="4" fill="#d97706" />
          {/* Ear tips */}
          <polygon points="175 105, 172 82, 185 96" stroke={strokeColor} strokeWidth="3" fill="#b45309" />
          <polygon points="225 105, 228 82, 215 96" stroke={strokeColor} strokeWidth="3" fill="#b45309" />
          {/* Cute face, big black eyes and highlight */}
          <circle cx="188" cy="118" r="7" fill="#000" />
          <circle cx="187" cy="116" r="2.5" fill="#fff" />
          <circle cx="212" cy="118" r="7" fill="#000" />
          <circle cx="211" cy="116" r="2.5" fill="#fff" />
          <ellipse cx="200" cy="128" rx="8" ry="6" fill="#fef3c7" />
          <polygon points="198 126, 202 126, 200 129" fill="#000" />
          {/* Cheek rosy pink */}
          <circle cx="178" cy="125" r="4" fill="#fda4af" />
          <circle cx="222" cy="125" r="4" fill="#fda4af" />
          {/* Mini acorn in hands */}
          <ellipse cx="200" cy="178" rx="10" ry="12" stroke={strokeColor} strokeWidth="3" fill="#78350f" />
          <path d="M 190 170 Q 200 165 210 170" stroke={strokeColor} strokeWidth="3" fill="#92400e" />
        </motion.g>
      );
    }

    if (normType.includes("jellyfish") || normType.includes("luna")) {
      return (
        <motion.g animate={floatAnim} transition={{ repeat: Infinity, duration: 4.2, ease: "easeInOut" }}>
          {/* Falling wavy tentacles */}
          {[...Array(5)].map((_, i) => (
            <motion.path
              key={i}
              d={`M ${180 + i * 10} 185 Q ${175 + i * 11} 220 ${180 + i * 10} 250`}
              stroke="#fb7185"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              animate={{
                d: [
                  `M ${180 + i * 10} 185 Q ${170 + i * 11 + (i % 2 === 0 ? 5 : -5)} 215 ${180 + i * 10} 250`,
                  `M ${180 + i * 10} 185 Q ${190 + i * 11 - (i % 2 === 0 ? 5 : -5)} 225 ${180 + i * 10} 250`,
                  `M ${180 + i * 10} 185 Q ${170 + i * 11 + (i % 2 === 0 ? 5 : -5)} 215 ${180 + i * 10} 250`
                ]
              }}
              transition={{ repeat: Infinity, duration: 2.5 + i * 0.4, ease: "easeInOut" }}
            />
          ))}
          {/* Main Bell */}
          <path d="M 155 170 C 155 110, 245 110, 245 170 C 245 185, 155 185, 155 170 Z" stroke={strokeColor} strokeWidth="4" fill="#fda4af" />
          {/* Animated Glow Core */}
          <motion.ellipse 
            cx="200" 
            cy="155" 
            rx="25" 
            ry="20" 
            fill="#fecdd3" 
            animate={{ opacity: [0.4, 0.9, 0.4], scale: [0.9, 1.1, 0.9] }} 
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
          {/* Cheek & Happy Eyes */}
          <circle cx="185" cy="162" r="6" fill="#000" />
          <circle cx="184" cy="160" r="2" fill="#fff" />
          <circle cx="215" cy="162" r="6" fill="#000" />
          <circle cx="214" cy="160" r="2" fill="#fff" />
          <circle cx="176" cy="168" r="4" fill="#f43f5e" />
          <circle cx="224" cy="168" r="4" fill="#f43f5e" />
          <path d="M 197 167 Q 200 171 203 167" stroke={strokeColor} strokeWidth="2.5" fill="none" />
        </motion.g>
      );
    }

    // Default: Magical Teddy Bear
    return (
      <motion.g animate={floatAnim} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}>
        {/* Round ears */}
        <circle cx="165" cy="110" r="16" stroke={strokeColor} strokeWidth="4" fill="#ea580c" />
        <circle cx="165" cy="110" r="8" fill="#fda4af" />
        <circle cx="235" cy="110" r="16" stroke={strokeColor} strokeWidth="4" fill="#ea580c" />
        <circle cx="235" cy="110" r="8" fill="#fda4af" />
        {/* Body */}
        <circle cx="200" cy="195" r="45" stroke={strokeColor} strokeWidth="4" fill="#ea580c" />
        <ellipse cx="200" cy="202" rx="20" ry="25" fill="#ffedd5" />
        {/* Head */}
        <circle cx="200" cy="140" r="38" stroke={strokeColor} strokeWidth="4" fill="#f97316" />
        {/* Big bright puppy eyes */}
        <circle cx="186" cy="132" r="6.5" fill="#000" />
        <circle cx="185" cy="130" r="2" fill="#fff" />
        <circle cx="214" cy="132" r="6.5" fill="#000" />
        <circle cx="213" cy="130" r="2" fill="#fff" />
        {/* Snout */}
        <ellipse cx="200" cy="144" rx="10" ry="8" fill="#ffedd5" />
        <circle cx="200" cy="141" r="3.5" fill="#000" />
        <path d="M 196 146 Q 200 150 204 146" stroke={strokeColor} strokeWidth="2.5" fill="none" />
      </motion.g>
    );
  };

  return (
    <div className={`relative w-full h-full bg-gradient-to-b ${bgGradient} flex items-center justify-center overflow-hidden rounded-2xl border-4 border-amber-400 p-2 shadow-inner min-h-[300px]`}>
      {/* Decorative stars / bubbles drifting across the page */}
      <svg className="w-full h-full max-h-[380px]" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="planetGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="100%" stopColor="#ef4444" />
          </radialGradient>
        </defs>

        {renderBackgroundElements()}
        {renderProtagonist()}

        {/* Dynamic decorative magical text/border when loading */}
        {isLoading && (
          <motion.rect
            x="5"
            y="5"
            width="390"
            height="290"
            rx="12"
            stroke="#f59e0b"
            strokeWidth="3"
            strokeDasharray="10,5"
            animate={{ strokeDashoffset: [0, -30] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            fill="none"
          />
        )}
      </svg>

      {isLoading && (
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs flex flex-col items-center justify-center text-center p-4">
          <motion.div
            animate={{ scale: [1, 1.12, 1], rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-4xl filter drop-shadow-md mb-2"
          >
            🪄
          </motion.div>
          <div className="bg-amber-400 text-slate-900 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider animate-bounce shadow-md">
            Charming the page...
          </div>
        </div>
      )}
    </div>
  );
}
export type { MagicIllustratorProps };
