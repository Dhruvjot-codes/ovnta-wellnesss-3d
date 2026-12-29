import React from 'react';

export type BoundaryVariant =
  | 'hero-entry'
  | 'neem-tulsi'
  | 'amla-ashwa'
  | 'brahmi-haldi'
  | 'giloy-moringa'
  | 'about-herbs';

interface BoundaryLeavesProps {
  variant: BoundaryVariant;
}

/**
 * Distinct multi-species Ayurvedic leaf sprays bridging section transitions.
 * Driven smoothly by IntersectionObserver (`.is-in-view`) + `--seam-shift` parallax.
 */
export const BoundaryLeaves: React.FC<BoundaryLeavesProps> = ({ variant }) => {
  if (variant === 'hero-entry') {
    return (
      <div className="hero-entry-leaves" aria-hidden="true">
        {/* Top-left crisp Neem & dew-kissed twig sweeping in on load */}
        <svg
          className="hero-leaf-sprig hero-leaf-sprig--tl"
          viewBox="0 0 280 220"
          fill="none"
        >
          <defs>
            <linearGradient id="heroLeafG1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#144d2e" />
              <stop offset="65%" stopColor="#2c7b42" />
              <stop offset="100%" stopColor="#72b643" />
            </linearGradient>
            <linearGradient id="heroLeafG2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1b5e36" />
              <stop offset="100%" stopColor="#94cc54" />
            </linearGradient>
          </defs>
          <path d="M-8 14 C 52 54, 118 82, 206 112" stroke="#184e2e" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M22 36 C 54 12, 102 18, 118 52 C 74 58, 42 54, 22 36 Z" fill="url(#heroLeafG1)" />
          <path d="M62 62 C 110 38, 162 56, 174 96 C 122 96, 86 84, 62 62 Z" fill="url(#heroLeafG2)" />
          <path d="M126 92 C 176 74, 224 94, 244 134 C 188 134, 148 118, 126 92 Z" fill="url(#heroLeafG1)" />
          <path d="M36 58 C 16 102, 28 148, 66 168 C 76 122, 66 86, 36 58 Z" fill="url(#heroLeafG2)" />
          <path d="M98 86 C 84 136, 102 178, 144 192 C 148 146, 130 112, 98 86 Z" fill="url(#heroLeafG1)" />
          {/* Golden morning dew pearls */}
          <circle cx="96" cy="46" r="4" fill="#fff6cf" opacity="0.88" />
          <circle cx="152" cy="82" r="3.2" fill="#fff6cf" opacity="0.82" />
        </svg>

        {/* Bottom-left soft receding Giloy & Tulsi foliage gliding out across hero floor */}
        <svg
          className="hero-leaf-sprig hero-leaf-sprig--bl"
          viewBox="0 0 260 180"
          fill="none"
        >
          <path d="M-10 154 C 46 116, 114 96, 186 78" stroke="#184d2d" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 140 C 32 94, 82 88, 98 118 C 68 138, 36 144, 12 140 Z" fill="#21683a" opacity="0.92" />
          <path d="M68 114 C 96 66, 152 68, 166 100 C 128 118, 94 122, 68 114 Z" fill="#469644" opacity="0.9" />
          <path d="M126 94 C 156 54, 206 58, 224 88 C 186 106, 150 108, 126 94 Z" fill="#175230" opacity="0.86" />
          <circle cx="192" cy="54" r="5" fill="#d6a947" opacity="0.7" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`leaf-seam leaf-seam--${variant}`}
      data-leaf-seam=""
      aria-hidden="true"
    >
      {variant === 'neem-tulsi' && (
        <>
          {/* Left: Compound serrated Neem spray sweeping inward */}
          <svg className="seam-cluster seam-cluster--left" viewBox="0 0 320 180" fill="none">
            <defs>
              <linearGradient id="neemG" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#124729" />
                <stop offset="100%" stopColor="#5da63e" />
              </linearGradient>
            </defs>
            <path d="M-12 94 C 66 84, 154 78, 272 96" stroke="#184e2e" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M24 88 C 46 42, 92 34, 108 66 C 84 82, 52 90, 24 88 Z" fill="url(#neemG)" />
            <path d="M84 80 C 110 34, 162 30, 176 64 C 146 80, 112 86, 84 80 Z" fill="#2c7a3f" />
            <path d="M148 82 C 176 42, 226 42, 238 74 C 206 88, 174 90, 148 82 Z" fill="url(#neemG)" />
            <path d="M52 94 C 42 136, 72 162, 108 148 C 102 120, 80 100, 52 94 Z" fill="#3a8b41" />
            <path d="M122 92 C 118 138, 152 162, 186 146 C 176 116, 152 98, 122 92 Z" fill="url(#neemG)" />
            <path d="M214 90 C 242 74, 282 78, 298 98 C 270 110, 238 106, 214 90 Z" fill="#70b545" />
          </svg>

          {/* Right: Fragrant Tulsi (Holy Basil) rounded paired leaves + golden blossom */}
          <svg className="seam-cluster seam-cluster--right" viewBox="0 0 320 180" fill="none">
            <defs>
              <linearGradient id="tulsiG" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#165031" />
                <stop offset="100%" stopColor="#65ad47" />
              </linearGradient>
            </defs>
            <path d="M332 102 C 254 88, 174 84, 72 104" stroke="#45334e" strokeWidth="3" strokeLinecap="round" />
            <path d="M286 94 C 266 44, 214 40, 200 74 C 224 94, 256 98, 286 94 Z" fill="url(#tulsiG)" />
            <path d="M218 86 C 192 34, 134 36, 124 72 C 152 92, 188 94, 218 86 Z" fill="#2e7c40" />
            <path d="M150 92 C 118 52, 68 62, 64 96 C 92 108, 126 106, 150 92 Z" fill="url(#tulsiG)" />
            <path d="M244 98 C 242 142, 202 162, 172 144 C 184 118, 214 102, 244 98 Z" fill="#469644" />
            <circle cx="88" cy="70" r="5" fill="#e2b44e" opacity="0.85" />
            <circle cx="72" cy="82" r="3.5" fill="#fff3c2" opacity="0.9" />
          </svg>
        </>
      )}

      {variant === 'amla-ashwa' && (
        <>
          {/* Left: Broad Ashwagandha ribbed botanical leaves + berry accent */}
          <svg className="seam-cluster seam-cluster--left" viewBox="0 0 320 180" fill="none">
            <path d="M-8 108 C 68 94, 156 84, 250 100" stroke="#225732" strokeWidth="3" strokeLinecap="round" />
            <path d="M28 96 C 36 44, 98 28, 128 68 C 102 96, 62 106, 28 96 Z" fill="#1d6037" />
            <path d="M36 94 C 68 78, 96 68, 118 68" stroke="#9ad165" strokeWidth="1.4" opacity="0.7" />
            <path d="M112 88 C 134 40, 196 38, 214 78 C 182 98, 142 102, 112 88 Z" fill="#3b8c42" />
            <circle cx="104" cy="112" r="9" fill="#d99a26" />
            <circle cx="101" cy="109" r="3" fill="#fff0b3" opacity="0.85" />
          </svg>

          {/* Right: Feathered Amla (Gooseberry) sprig + translucent green berries */}
          <svg className="seam-cluster seam-cluster--right" viewBox="0 0 340 180" fill="none">
            <path d="M348 92 C 266 86, 170 86, 66 96" stroke="#285f34" strokeWidth="2.8" strokeLinecap="round" />
            {[294, 264, 234, 204, 174, 144, 114].map((x, idx) => (
              <g key={x} opacity={1 - idx * 0.06}>
                <path
                  d={`M${x} 88 C ${x - 8} 58, ${x - 28} 50, ${x - 34} 68 C ${x - 22} 84, ${x - 8} 90, ${x} 88 Z`}
                  fill={idx % 2 === 0 ? '#2b7b3e' : '#58a440'}
                />
                <path
                  d={`M${x - 6} 92 C ${x - 10} 122, ${x - 30} 130, ${x - 36} 112 C ${x - 24} 96, ${x - 10} 92, ${x - 6} 92 Z`}
                  fill={idx % 2 === 0 ? '#459542' : '#1b5d34'}
                />
              </g>
            ))}
            <circle cx="242" cy="126" r="11" fill="#89be47" />
            <circle cx="238" cy="122" r="3.5" fill="#e9f8c6" opacity="0.85" />
            <circle cx="218" cy="134" r="9" fill="#c99c38" />
          </svg>
        </>
      )}

      {variant === 'brahmi-haldi' && (
        <>
          {/* Left: Brahmi scalloped trailing rosettes */}
          <svg className="seam-cluster seam-cluster--left" viewBox="0 0 310 175" fill="none">
            <path d="M-10 92 Q 80 76 174 96 T 278 86" stroke="#2d6d3b" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            {[
              [42, 72, 20, '#2a793f'],
              [84, 110, 18, '#55a143'],
              [126, 68, 22, '#1e6036'],
              [172, 114, 19, '#6db24a'],
              [216, 74, 17, '#348540'],
            ].map(([cx, cy, r, fill], idx) => (
              <circle key={idx} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} opacity="0.92" />
            ))}
            <circle cx="256" cy="90" r="11" fill="#d9ab43" opacity="0.82" />
          </svg>

          {/* Right: Elongated Turmeric (Haldi) leaves + warm golden spice glow */}
          <svg className="seam-cluster seam-cluster--right" viewBox="0 0 320 175" fill="none">
            <path d="M332 104 C 242 86, 152 68, 48 92 C 138 116, 232 118, 332 104 Z" fill="#1b5e35" />
            <path d="M316 86 C 234 52, 150 40, 74 58 C 154 88, 234 98, 316 86 Z" fill="#469644" opacity="0.92" />
            <path d="M294 94 L 96 66" stroke="#b6df73" strokeWidth="1.5" opacity="0.65" />
            <circle cx="88" cy="116" r="8" fill="#d99416" opacity="0.86" />
          </svg>
        </>
      )}

      {variant === 'giloy-moringa' && (
        <>
          {/* Left: Heart-shaped Giloy vine spray */}
          <svg className="seam-cluster seam-cluster--left" viewBox="0 0 300 170" fill="none">
            <path d="M-8 94 C 72 86, 154 78, 242 96" stroke="#245d34" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M54 82 C 30 48, 72 22, 92 46 C 112 22, 154 48, 130 82 C 112 102, 92 106, 92 106 C 92 106, 72 102, 54 82 Z" fill="#236a3b" />
            <path d="M144 92 C 128 62, 162 42, 178 60 C 194 42, 228 62, 212 92 C 198 108, 178 112, 178 112 C 178 112, 158 108, 144 92 Z" fill="#529e44" />
            <circle cx="242" cy="96" r="6" fill="#d4a33b" opacity="0.88" />
          </svg>

          {/* Right: Moringa airy oval leaflets */}
          <svg className="seam-cluster seam-cluster--right" viewBox="0 0 300 170" fill="none">
            <path d="M312 92 C 234 86, 152 84, 72 98" stroke="#225b34" strokeWidth="2.6" strokeLinecap="round" />
            {[258, 214, 170, 126].map((x, idx) => (
              <g key={x}>
                <ellipse cx={x} cy={66} rx="16" ry="11" transform={`rotate(-22 ${x} 66)`} fill={idx % 2 === 0 ? '#27743d' : '#61aa46'} />
                <ellipse cx={x - 10} cy={112} rx="15" ry="10" transform={`rotate(24 ${x - 10} 112)`} fill={idx % 2 === 0 ? '#469644' : '#1b5d34'} />
              </g>
            ))}
          </svg>
        </>
      )}

      {variant === 'about-herbs' && (
        <>
          {/* Left: Lush sunlit mountain-valley leaf sprig with golden buds */}
          <svg className="seam-cluster seam-cluster--left" viewBox="0 0 310 180" fill="none">
            <path d="M-12 98 C 70 86, 156 76, 258 94" stroke="#184d2c" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M22 92 C 42 42, 98 34, 118 70 C 86 92, 52 98, 22 92 Z" fill="#236b39" />
            <path d="M92 84 C 118 36, 174 36, 190 72 C 156 92, 122 96, 92 84 Z" fill="#4f9d41" />
            <path d="M164 88 C 194 48, 246 54, 258 86 C 224 102, 190 102, 164 88 Z" fill="#77b844" />
            <path d="M62 96 C 58 140, 96 162, 130 144 C 118 116, 92 100, 62 96 Z" fill="#175230" />
            <circle cx="144" cy="118" r="7" fill="#e5b342" opacity="0.9" />
            <circle cx="141" cy="115" r="2.6" fill="#fff7d6" />
          </svg>

          {/* Right: Golden-veined Tulsi & Ashwagandha arch leaves */}
          <svg className="seam-cluster seam-cluster--right" viewBox="0 0 310 180" fill="none">
            <path d="M322 96 C 242 84, 156 78, 60 96" stroke="#1c5432" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M284 90 C 266 40, 210 36, 194 70 C 224 92, 256 96, 284 90 Z" fill="#1d6136" />
            <path d="M214 84 C 188 38, 132 42, 120 76 C 152 94, 186 94, 214 84 Z" fill="#479743" />
            <path d="M148 92 C 116 56, 68 66, 62 96 C 92 108, 124 106, 148 92 Z" fill="#70b545" />
            <path d="M242 96 C 244 138, 206 160, 174 142 C 184 116, 212 100, 242 96 Z" fill="#2c7a3f" />
            <circle cx="102" cy="64" r="5" fill="#fff3c2" opacity="0.9" />
          </svg>
        </>
      )}
    </div>
  );
};
