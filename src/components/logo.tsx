import { Caveat } from "next/font/google";

export const caveat = Caveat({ 
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

export function Logo({ className = "h-12 w-auto" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        className="h-full w-auto drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background Circle */}
        <circle cx="50" cy="50" r="50" fill="#149494" />
        
        {/* Heart & Feather Path */}
        <path
          d="M 25 65 C 20 50, 35 45, 45 60 C 55 45, 70 50, 65 65 C 60 80, 45 85, 45 85 C 45 85, 70 75, 80 50"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="transparent"
        />
        
        {/* Feather Details */}
        <path
          d="M 75 57 C 78 50, 82 45, 85 45 C 85 52, 80 56, 75 57 Z"
          fill="white"
        />
        
        {/* Tussna Text */}
        <text
          x="50"
          y="45"
          fontFamily="var(--font-caveat), cursive"
          fontSize="32"
          fontWeight="700"
          fill="white"
          textAnchor="middle"
          letterSpacing="1"
        >
          Tussna
        </text>
        
        {/* Culture & Solidarité Text */}
        <text
          x="45"
          y="72"
          fontFamily="sans-serif"
          fontSize="7"
          fontWeight="500"
          fill="white"
          textAnchor="middle"
        >
          Culture & Solidarité
        </text>
      </svg>
      <div className="flex flex-col">
        <span className="font-bold text-lg leading-tight tracking-tight">TUSSNA</span>
        <span className="text-[10px] text-muted-foreground font-semibold tracking-widest uppercase">ASBL</span>
      </div>
    </div>
  );
}
