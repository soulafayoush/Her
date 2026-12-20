interface HeroIllustrationProps {
  className?: string;
}

/**
 * Decorative Hero Illustration
 * Female silhouette with flowing hair - matching the brand logo style
 * Purple to cyan gradient
 */
export function HeroIllustration({ className = "" }: HeroIllustrationProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Background blob */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-purple-light/30 to-brand-cyan/30 rounded-full blur-3xl" />

      {/* Female silhouette SVG */}
      <svg
        viewBox="0 0 400 400"
        className="relative w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6527BE" />
            <stop offset="50%" stopColor="#9681EB" />
            <stop offset="100%" stopColor="#45CFDD" />
          </linearGradient>
          <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9681EB" />
            <stop offset="100%" stopColor="#45CFDD" />
          </linearGradient>
        </defs>

        {/* Flowing hair - left side */}
        <path
          d="M 120 120 Q 60 180 80 260 Q 70 320 100 380"
          stroke="url(#hairGradient)"
          strokeWidth="4"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M 130 110 Q 50 170 60 250 Q 50 310 80 370"
          stroke="url(#hairGradient)"
          strokeWidth="3"
          fill="none"
          opacity="0.4"
        />

        {/* Head */}
        <circle cx="200" cy="140" r="55" fill="url(#heroGradient)" opacity="0.9" />

        {/* Body */}
        <path
          d="M 140 400 Q 140 220 200 220 Q 260 220 260 400 Z"
          fill="url(#heroGradient)"
          opacity="0.8"
        />

        {/* Flowing hair - right side */}
        <path
          d="M 280 120 Q 340 180 320 260 Q 330 320 300 380"
          stroke="url(#hairGradient)"
          strokeWidth="4"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M 270 110 Q 350 170 340 250 Q 350 310 320 370"
          stroke="url(#hairGradient)"
          strokeWidth="3"
          fill="none"
          opacity="0.4"
        />

        {/* Decorative sparkles */}
        <g opacity="0.7">
          <circle cx="80" cy="100" r="3" fill="#45CFDD" />
          <circle cx="340" cy="80" r="4" fill="#9681EB" />
          <circle cx="350" cy="180" r="2" fill="#45CFDD" />
          <circle cx="60" cy="200" r="2.5" fill="#9681EB" />
          <path d="M 90 60 L 90 50 M 85 55 L 95 55" stroke="#45CFDD" strokeWidth="2" />
          <path d="M 320 50 L 320 40 M 315 45 L 325 45" stroke="#9681EB" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Decorative floral ornament - used as section dividers
 */
export function FloralOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="floralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6527BE" />
          <stop offset="100%" stopColor="#45CFDD" />
        </linearGradient>
      </defs>
      {/* Center flower */}
      <g transform="translate(100, 100)">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-30"
            rx="12"
            ry="25"
            fill="url(#floralGradient)"
            opacity="0.7"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="10" fill="#45CFDD" />
      </g>
      {/* Sparkles */}
      <circle cx="40" cy="40" r="3" fill="#9681EB" opacity="0.5" />
      <circle cx="160" cy="60" r="2" fill="#45CFDD" opacity="0.5" />
      <circle cx="170" cy="150" r="3" fill="#9681EB" opacity="0.5" />
    </svg>
  );
}
