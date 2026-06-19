import React from 'react';

interface MoodStickerProps {
  moodId: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function MoodSticker({ moodId, size = 'md', className = '' }: MoodStickerProps) {
  // Map size keys to responsive CSS dimensions
  const sizeClasses = {
    xs: 'w-6 h-6',
    sm: 'w-10 h-10',
    md: 'w-14 h-14',
    lg: 'w-24 h-24',
    xl: 'w-36 h-36',
  };

  const selectedSize = sizeClasses[size] || sizeClasses.md;

  // Render the specific custom SVG matching our Y2K collage mood
  const renderStickerSVG = () => {
    switch (moodId) {
      case 'soft':
        // Cute periwinkle-lavender Bear Patch with cozy yellow/pink embroidered details
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="soft-grad-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C7D2FE" />
                <stop offset="100%" stopColor="#818CF8" />
              </linearGradient>
              <linearGradient id="soft-grad-ear" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
              {/* Fabric/Needle Weave Pattern */}
              <pattern id="soft-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#ffffff" strokeWidth="0.4" opacity="0.18" />
              </pattern>
              {/* Marrowed edge drop shadow */}
              <filter id="soft-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#soft-patch-shadow)">
              {/* Outer dense white stitch overcasting */}
              <circle cx="25" cy="25" r="18" fill="white" />
              <circle cx="75" cy="25" r="18" fill="white" />
              <rect x="12" y="18" width="76" height="70" rx="35" fill="white" />
              
              {/* White stitching rows (marrowed border detail) */}
              <circle cx="25" cy="25" r="16.5" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="1.5,1" />
              <circle cx="75" cy="25" r="16.5" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="1.5,1" />
              <rect x="14" y="20" width="72" height="66" rx="33" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="1.5,1" fill="none" />

              {/* Bear Ears and Head Body (Fabric with Weave) */}
              <g>
                <circle cx="25" cy="25" r="14" fill="url(#soft-grad-bg)" stroke="black" strokeWidth="3" />
                <circle cx="25" cy="25" r="14" fill="url(#soft-weave)" />
                <circle cx="75" cy="25" r="14" fill="url(#soft-grad-bg)" stroke="black" strokeWidth="3" />
                <circle cx="75" cy="25" r="14" fill="url(#soft-weave)" />
                
                <circle cx="25" cy="25" r="7" fill="url(#soft-grad-ear)" stroke="black" strokeWidth="2" />
                <circle cx="25" cy="25" r="7" fill="url(#soft-weave)" />
                <circle cx="75" cy="25" r="7" fill="url(#soft-grad-ear)" stroke="black" strokeWidth="2" />
                <circle cx="75" cy="25" r="7" fill="url(#soft-weave)" />
              </g>

              {/* Head Base Canvas */}
              <rect x="18" y="24" width="64" height="58" rx="28" fill="url(#soft-grad-bg)" stroke="black" strokeWidth="3.5" />
              <rect x="18" y="24" width="64" height="58" rx="28" fill="url(#soft-weave)" />
              
              {/* Cute yellow running stitch inset on cheeks */}
              <rect x="22" y="28" width="56" height="50" rx="24" stroke="#FFF01F" strokeWidth="1.2" strokeDasharray="2,2" fill="none" />

              {/* Star Eyes (Embroidered sparkle yellow thread) */}
              <polygon points="34,42 37,47 43,47 38,51 40,56 34,53 28,56 30,51 25,47 31,47" fill="#FFF01F" stroke="black" strokeWidth="2" strokeLinejoin="round" />
              <polygon points="66,42 69,47 75,47 70,51 72,56 66,53 60,56 62,51 57,47 63,47" fill="#FFF01F" stroke="black" strokeWidth="2" strokeLinejoin="round" />
              
              {/* White stitch highlights inside eyes */}
              <circle cx="34" cy="47" r="2" fill="white" />
              <circle cx="66" cy="47" r="2" fill="white" />
              
              {/* Cute Embroidered pink heart blushing cheeks */}
              <path d="M23,62 C23,59 26,59 27,61 C28,59 31,59 31,62 C31,65 27,67 27,67 C27,67 23,65 23,62 Z" fill="#F472B6" stroke="black" strokeWidth="1" />
              <path d="M69,62 C69,59 72,59 73,61 C74,59 77,59 77,62 C77,65 73,67 73,67 C73,67 69,65 69,62 Z" fill="#F472B6" stroke="black" strokeWidth="1" />
              
              {/* Cute cat curved nose (W-mouth) - thick yarn stroke */}
              <ellipse cx="50" cy="58" rx="4" ry="2.5" fill="black" />
              <path d="M43,62 C45,64.5 48,64.5 50,62 C52,64.5 55,64.5 57,62" stroke="black" strokeWidth="3.2" strokeLinecap="round" fill="none" />
              
              {/* Star clip in hair - yellow yarn thread */}
              <polygon points="21,21 24,24 28,24 25,27 27,31 22,29 17,31 19,27 15,24 19,24" fill="#FBBF24" stroke="black" strokeWidth="2" />
              
              {/* Soft thread highlights (White Running lines) on bear forehead */}
              <path d="M40,31 Q50,28 60,31" stroke="white" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,1.5" />
            </g>
          </svg>
        );

      case 'vibing':
        // Cool mint green alien with yellow star shades - classic retro patch style
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="vib-grad-head" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A7F3D0" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
              <linearGradient id="vib-grad-lenses" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF01F" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
              <pattern id="vib-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.12" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="vib-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#vib-patch-shadow)">
              {/* White overcasting stitch border */}
              <path d="M18,35 C18,7 82,7 82,35 C82,64 72,87 50,87 C28,87 18,64 18,35 Z" fill="white" />
              <path d="M18,35 C18,7 82,7 82,35 C82,64 72,87 50,87 C28,87 18,64 18,35 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" />

              {/* Alien Head (Mint green fabric patch) */}
              <path d="M22,35 C22,11 78,11 78,35 C78,61 68,83 50,83 C32,83 22,61 22,35 Z" fill="url(#vib-grad-head)" stroke="black" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M22,35 C22,11 78,11 78,35 C78,61 68,83 50,83 C32,83 22,61 22,35 Z" fill="url(#vib-weave)" />
              
              {/* White accent running stitch loop framing the brow */}
              <path d="M30,22 Q50,16 70,22" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3,2" />

              {/* Cool Star-Shaped Sunglasses (Heavy yellow embroidery thread) */}
              {/* Left Star Lens */}
              <polygon points="34,31 38,41 48,41 40,48 43,58 34,52 25,58 28,48 20,41 30,41" fill="url(#vib-grad-lenses)" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
              <polygon points="34,31 38,41 48,41 40,48 43,58 34,52 25,58 28,48 20,41 30,41" fill="url(#vib-weave)" />
              
              {/* Right Star Lens */}
              <polygon points="66,31 70,41 80,41 72,48 75,58 66,52 57,58 60,48 52,41 62,41" fill="url(#vib-grad-lenses)" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
              <polygon points="66,31 70,41 80,41 72,48 75,58 66,52 57,58 60,48 52,41 62,41" fill="url(#vib-weave)" />
              
              {/* Bridge of sunglasses (Thick stitch block) */}
              <path d="M47,44 L53,44" stroke="black" strokeWidth="4" strokeLinecap="round" />
              {/* Yellow lens glow thread accent stitches */}
              <path d="M24,42 L28,42" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <path d="M72,42 L76,42" stroke="white" strokeWidth="2" strokeLinecap="round" />
              
              {/* Pink stitched blush cheek spots */}
              <ellipse cx="28" cy="62" rx="4" ry="2" fill="#F472B6" stroke="black" strokeWidth="0.8" />
              <ellipse cx="72" cy="62" rx="4" ry="2" fill="#F472B6" stroke="black" strokeWidth="0.8" />
              
              {/* Smug smirk with cute tiny tooth */}
              <path d="M42,65 Q56,68 64,58" stroke="black" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              <polygon points="55,61 59,61 57,65" fill="white" stroke="black" strokeWidth="1.2" />
              
              {/* Floating embroidered retro star sparks (Classic nostalgic smiley companion motifs) */}
              <polygon points="81,18 83,21 86,21 84,23 85,26 81,24 77,26 78,23 76,21 79,21" fill="#FFF01F" stroke="black" strokeWidth="1" />
              <polygon points="12,50 14,53 17,53 15,55 16,58 12,56 8,58 9,55 7,53 10,53" fill="white" stroke="black" strokeWidth="1" />
            </g>
          </svg>
        );

      case 'chaos':
        // Unhinged orange monster with glossy gradient, 3 antennas, funny cross eyes, spiral wiggly tongue
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cho-grad-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDBA74" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
              <linearGradient id="cho-grad-tongue" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#BE185D" />
              </linearGradient>
              <pattern id="cho-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="cho-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#cho-patch-shadow)">
              {/* White marrowed backing contour */}
              <path d="M11,48 C11,20 89,20 89,48 C89,76 77,91 50,91 C23,91 11,76 11,48 Z" fill="white" />
              <path d="M11,48 C11,20 89,20 89,48 C89,76 77,91 50,91 C23,91 11,76 11,48 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" />
              
              {/* Antennas - thick stitched cord paths */}
              <path d="M30,25 Q18,15 23,11" stroke="black" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              <circle cx="23" cy="11" r="5" fill="#FFF01F" stroke="black" strokeWidth="2" />
              
              <path d="M50,22 L50,8" stroke="black" strokeWidth="4.5" strokeLinecap="round" />
              <polygon points="50,2 55,7 50,12 45,7" fill="#EF4444" stroke="black" strokeWidth="2" />

              <path d="M70,25 Q82,15 77,11" stroke="black" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              <circle cx="77" cy="11" r="5" fill="#22D3EE" stroke="black" strokeWidth="2" />

              {/* Head Blob (Sunset-orange canvas gradient) */}
              <path d="M15,50 C15,23 85,23 85,50 C85,75 75,86 50,86 C25,86 15,75 15,50 Z" fill="url(#cho-grad-bg)" stroke="black" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M15,50 C15,23 85,23 85,50 C85,75 75,86 50,86 C25,86 15,75 15,50 Z" fill="url(#cho-weave)" />
              
              {/* Comic-style yellow dashed highlight stitches */}
              <path d="M25,32 Q50,23 75,32" stroke="#FFF01F" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3,2" />

              {/* Left Eye: Big dizzy spiral, heavily stitched */}
              <circle cx="36" cy="46" r="11" fill="white" stroke="black" strokeWidth="3" />
              <path d="M36,46 C36,42 41,42 41,46 Q41,50 34,48" stroke="black" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              
              {/* Right Eye: Cross-stitch (classic stitched patch dizzy X) */}
              <circle cx="64" cy="46" r="11" fill="white" stroke="black" strokeWidth="3" />
              <path d="M59,41 L69,51 M69,41 L59,51" stroke="black" strokeWidth="3" strokeLinecap="round" />
              
              {/* Pink blush thread circles */}
              <ellipse cx="25" cy="56" rx="3.5" ry="1.5" fill="#F472B6" />
              <ellipse cx="75" cy="56" rx="3.5" ry="1.5" fill="#F472B6" />
              
              {/* Wide crazy open mouth */}
              <path d="M32,60 C32,60 42,78 64,62 L32,60 Z" fill="black" stroke="black" strokeWidth="3" strokeLinejoin="round" />
              {/* Tongue hanging out with pink fabric texture */}
              <path d="M46,62 C46,73 57,75 57,67 C57,62 50,61 46,62 Z" fill="url(#cho-grad-tongue)" stroke="black" strokeWidth="2" />
              <path d="M46,62 C46,73 57,75 57,67 C57,62 50,61 46,62 Z" fill="url(#cho-weave)" />
              <circle cx="50" cy="67" r="1.2" fill="white" />
            </g>
          </svg>
        );

      case 'melting':
        // Dripping bubblegum-pink slime face - redesigned as realistic melting smiley badge
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="melt-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#DB2777" />
              </linearGradient>
              <pattern id="melt-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="melt-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#melt-patch-shadow)">
              {/* White outline border overcasting */}
              <path d="M12,48 C12,20 88,20 88,48 C88,66 79,70 77,87 C76,93 67,93 65,84 C63,74 59,73 57,89 C55,95 46,95 44,81 C42,68 36,67 34,87 C32,93 25,93 23,83 C21,70 12,61 12,48 Z" fill="white" />
              <path d="M12,48 C12,20 88,20 88,48 C88,66 79,70 77,87 C76,93 67,93 65,84 C63,74 59,73 57,89 C55,95 46,95 44,81 C42,68 36,67 34,87 C32,93 25,93 23,83 C21,70 12,61 12,48 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" />
              
              {/* Melting Slime Face Body (glossy pink-grape gradient with cloth texture) */}
              <path d="M16,48 C16,23 84,23 84,48 C84,65 75,69 73,85 C72,90 65,90 63,81 Q61,71 55,86 C53,92 45,92 43,78 Q41,67 35,84 C33,89 26,89 24,80 Q22,68 16,60 Z" fill="url(#melt-grad)" stroke="black" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M16,48 C16,23 84,23 84,48 C84,65 75,69 73,85 C72,90 65,90 63,81 Q61,71 55,86 C53,92 45,92 43,78 Q41,67 35,84 C33,89 26,89 24,80 Q22,68 16,60 Z" fill="url(#melt-weave)" opacity="1.0" />
              
              {/* Yellow highlight sewing thread dashes framing the top contour */}
              <path d="M22,28 A32,32 0 0,1 78,28" stroke="#FFF01F" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3,1.5" />

              {/* Sinking Droop Eyes (Black chunky button stitches) */}
              <ellipse cx="34" cy="42" rx="4.5" ry="6.5" fill="black" stroke="black" strokeWidth="1" />
              <circle cx="33" cy="39" r="1.5" fill="white" />
              
              <ellipse cx="66" cy="42" rx="4.5" ry="6.5" fill="black" stroke="black" strokeWidth="1" />
              <circle cx="65" cy="39" r="1.5" fill="white" />
              
              {/* Blue running stitch sweat teardrop on cheek */}
              <path d="M74,53 C76,57 74,61 72,59 C70,57 72,53 74,53 Z" fill="#38BDF8" stroke="black" strokeWidth="1.2" />
              <circle cx="73" cy="55" r="0.6" fill="white" />
              
              {/* Distorted Wavy Melt Smile - thick yarn stitch */}
              <path d="M33,62 Q42,54 50,62 T67,60" fill="none" stroke="black" strokeWidth="3.5" strokeLinecap="round" />
              
              {/* Tiny Y2K retro flower hairclip stitched on */}
              <g transform="translate(18, 16) scale(0.6)">
                <circle cx="20" cy="20" r="14" fill="white" stroke="black" strokeWidth="2" />
                <path d="M20,8 Q20,20 32,20 Q20,20 20,32 Q20,20 8,20 Q20,20 20,8 Z" fill="#EF4444" stroke="black" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="20" cy="20" r="4.5" fill="#FFF01F" stroke="black" strokeWidth="1.5" />
              </g>
            </g>
          </svg>
        );

      case 'loved':
        // Sweet cuddling cherries with lovely Y2K star companion motifs in embroidered fabric
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="lov-cherry1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FB7185" />
                <stop offset="100%" stopColor="#E11D48" />
              </linearGradient>
              <linearGradient id="lov-cherry2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDA4AF" />
                <stop offset="100%" stopColor="#F43F5E" />
              </linearGradient>
              <pattern id="lov-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="lov-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#lov-patch-shadow)">
              {/* White patch backing border */}
              <path d="M18,52 Q37,7 68,11 Q78,5 83,18 C90,40 100,75 75,93 C50,97 44,95 24,88 C3,73 5,55 18,52 Z" fill="white" />
              <path d="M18,52 Q37,7 68,11 Q78,5 83,18 C90,40 100,75 75,93 C50,97 44,95 24,88 C3,73 5,55 18,52 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" />
              
              {/* Stem / Leaf - green thick rope thread */}
              <path d="M28,52 Q44,12 68,16" stroke="black" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M58,52 Q52,32 68,16" stroke="black" strokeWidth="4" strokeLinecap="round" fill="none" />
              
              {/* Leaf (green felt patch overlay) */}
              <path d="M60,15 C54,8 44,14 48,22 C55,27 64,22 60,15 Z" fill="#10B981" stroke="black" strokeWidth="2.5" />
              <path d="M60,15 C54,8 44,14 48,22 C55,27 64,22 60,15 Z" fill="url(#lov-weave)" />
              <path d="M54,16 L51,21" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
              
              {/* Cherry 1 (Left - Crimson pink stitch ball) */}
              <circle cx="32" cy="62" r="23" fill="url(#lov-cherry1)" stroke="black" strokeWidth="3.5" />
              <circle cx="32" cy="62" r="23" fill="url(#lov-weave)" />
              
              {/* Cherry 2 (Right - Baby pink stitch ball) */}
              <circle cx="66" cy="64" r="23" fill="url(#lov-cherry2)" stroke="black" strokeWidth="3.5" />
              <circle cx="66" cy="64" r="23" fill="url(#lov-weave)" />
              
              {/* White crescent line stitching highlights */}
              <path d="M17,53 A17,17 0 0,1 41,50" stroke="white" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,1.5" />
              <path d="M51,55 A17,17 0 0,1 75,52" stroke="white" strokeWidth="2" strokeLinecap="round" strokeDasharray="3,1.5" />
              
              {/* Cherry 1 Face (Cute sparkly star eyes) */}
              <circle cx="21" cy="58" r="3.5" fill="white" stroke="black" strokeWidth="1.2" />
              <circle cx="35" cy="58" r="3.5" fill="white" stroke="black" strokeWidth="1.2" />
              <circle cx="21" cy="57" r="1.5" fill="black" />
              <circle cx="35" cy="57" r="1.5" fill="black" />
              <ellipse cx="28" cy="65" rx="5" ry="2" fill="#FDA4AF" />
              <path d="M25,64 Q28,67 31,64" stroke="black" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              
              {/* Cherry 2 Face (Happy narrow eye arches) */}
              <path d="M54,58 Q58,55 61,59" stroke="black" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M71,58 Q75,55 78,59" stroke="black" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M61,66 Q66,71 71,66" stroke="black" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              <ellipse cx="66" cy="63" rx="4.5" ry="1.8" fill="#F43F5E" />

              {/* Floating sweet custom pink pixel hearts */}
              <path d="M46,38 C46,36 43,33 41,35 C39,37 41,41 46,44 C51,41 53,37 51,35 C49,33 46,36 46,38 Z" fill="#FF2E93" stroke="black" strokeWidth="1.5" />
              <polygon points="82,44 84,41 87,41 85,43 87,46 82,44 77,46 79,43 77,41 80,41" fill="#FFF01F" stroke="black" strokeWidth="1.2" />
            </g>
          </svg>
        );

      case 'sleepy':
        // Periwinkle Music Cassette patch wearing a fuzzy sleep cap
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="slp-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A5B4FC" />
                <stop offset="100%" stopColor="#6366F1" />
              </linearGradient>
              <pattern id="slp-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="slp-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#slp-patch-shadow)">
              {/* White background cloth backing block */}
              <rect x="7" y="21" width="86" height="58" rx="14" fill="white" />
              <rect x="7" y="21" width="86" height="58" rx="14" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" fill="none" />
              
              {/* Cassette Shape (deep violet woven patch) */}
              <rect x="11" y="24" width="78" height="52" rx="10" fill="url(#slp-grad)" stroke="black" strokeWidth="3.5" />
              <rect x="11" y="24" width="78" height="52" rx="10" fill="url(#slp-weave)" />
              
              {/* White running border stitches */}
              <rect x="15" y="28" width="70" height="44" rx="6" stroke="white" strokeWidth="1.2" strokeDasharray="3,2" fill="none" />

              {/* Tape Label Sticker (Cream canvas piece stitched in) */}
              <rect x="22" y="32" width="56" height="28" rx="4" fill="#FFFBEB" stroke="black" strokeWidth="2.5" />
              <rect x="22" y="32" width="56" height="28" rx="4" fill="url(#slp-weave)" />
              
              {/* Cassette Gear Holes (yellow eyes with thick stitches) */}
              <circle cx="36" cy="46" r="8" fill="#FFF01F" stroke="black" strokeWidth="2" />
              <circle cx="64" cy="46" r="8" fill="#FFF01F" stroke="black" strokeWidth="2" />
              
              {/* Peaceful closed sleep eyelashes */}
              <path d="M31,45 Q36,50 41,45" stroke="black" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M59,45 Q64,50 69,45" stroke="black" strokeWidth="3" strokeLinecap="round" fill="none" />
              
              {/* Blushing cheeks and mouth */}
              <ellipse cx="26" cy="54" rx="2.5" ry="1.2" fill="#F472B6" />
              <ellipse cx="74" cy="54" rx="2.5" ry="1.2" fill="#F472B6" />
              <path d="M47,53 Q50,56 53,53" stroke="black" strokeWidth="2.5" strokeLinecap="round" fill="none" />

              {/* Sleeping stocking cap (red felt canvas) */}
              <path d="M14,25 Q11,2 26,6 Q38,10 32,18 Z" fill="#F43F5E" stroke="black" strokeWidth="2.5" />
              <path d="M14,25 Q11,2 26,6 Q38,10 32,18 Z" fill="url(#slp-weave)" opacity="0.6" />
              <path d="M16,18 L24,21 M18,12 L28,15 M22,6 L33,9" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="28" cy="5" r="4.5" fill="white" stroke="black" strokeWidth="1.5" />

              {/* Nostalgic vintage Zzz letters */}
              <text x="76" y="22" fill="#3B82F6" fontSize="14" fontWeight="900" transform="rotate(15, 78, 18)" stroke="black" strokeWidth="1" strokeLinejoin="round" style={{ fontFamily: 'monospace' }}>Z</text>
              <text x="82" y="33" fill="#F43F5E" fontSize="10" fontWeight="900" transform="rotate(5, 82, 33)" stroke="black" strokeWidth="1" style={{ fontFamily: 'monospace' }}>z</text>
            </g>
          </svg>
        );

      case 'hyped':
        // Retro starburst badge with bright golden embroidery and red stitched details
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hyp-grad-star" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF01F" />
                <stop offset="100%" stopColor="#FB923C" />
              </linearGradient>
              <pattern id="hyp-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="hyp-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#hyp-patch-shadow)">
              {/* White outline margin stitching */}
              <path d="M50,2 L64,21 L84,13 L80,34 L97,39 L83,55 L90,77 L69,75 L60,95 L50,80 L40,95 L31,75 L10,77 L17,55 L3,39 L20,34 L16,13 L36,21 Z" fill="white" />
              <path d="M50,2 L64,21 L84,13 L80,34 L97,39 L83,55 L90,77 L69,75 L60,95 L50,80 L40,95 L31,75 L10,77 L17,55 L3,39 L20,34 L16,13 L36,21 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" />
              
              {/* Yellow Starburst Badge Body (Chunky gold canvas patch) */}
              <path d="M50,6 L62,23 L81,16 L77,36 L93,41 L80,55 L86,74 L67,72 L60,90 L50,76 L40,90 L33,72 L14,74 L20,55 L7,41 L23,36 L19,16 L38,23 Z" fill="url(#hyp-grad-star)" stroke="black" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M50,6 L62,23 L81,16 L77,36 L93,41 L80,55 L86,74 L67,72 L60,90 L50,76 L40,90 L33,72 L14,74 L20,55 L7,41 L23,36 L19,16 L38,23 Z" fill="url(#hyp-weave)" />
              
              {/* Red running stitch detail star inset */}
              <path d="M50,14 L58,26 L73,21 L70,35 L83,39 L73,49 L77,63 L63,61 L58,73 L50,63 L42,73 L37,61 L23,63 L27,49 L17,39 L30,35 L27,21 L42,26 Z" stroke="#EF4444" strokeWidth="1.2" strokeDasharray="3,2" fill="none" />

              {/* Lightning Bolt Eye Left */}
              <polygon points="28,34 38,34 33,42 39,42 29,54 32,45 27,45" fill="#38BDF8" stroke="black" strokeWidth="2.2" strokeLinejoin="round" />
              {/* Lightning Bolt Eye Right */}
              <polygon points="62,34 72,34 67,42 73,42 63,54 66,45 61,45" fill="#38BDF8" stroke="black" strokeWidth="2.2" strokeLinejoin="round" />
              
              {/* Giant Open Laughing Mouth with tongue */}
              <ellipse cx="50" cy="58" rx="14" ry="11" fill="black" stroke="black" strokeWidth="2.5" />
              <path d="M37,58 C37,67 50,71 63,58 L37,58 Z" fill="#EF4444" stroke="black" strokeWidth="1.2" />
              <path d="M43,64 C43,64 50,59 57,64" stroke="white" strokeWidth="2" strokeLinecap="round" />
              
              {/* Cute neon blush details */}
              <ellipse cx="23" cy="57" rx="3" ry="1.5" fill="#E11D48" />
              <ellipse cx="77" cy="57" rx="3" ry="1.5" fill="#E11D48" />
            </g>
          </svg>
        );

      case 'dead':
        // Dead 8-Ball Patch style with saintly cross bandaid
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="ded-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
              <pattern id="ded-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="ded-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#ded-patch-shadow)">
              {/* White circular overcasting backplate */}
              <circle cx="50" cy="50" r="41" fill="white" />
              <circle cx="50" cy="50" r="41" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" />
              
              {/* Main Sphere (Black slate fabric weave patch) */}
              <circle cx="50" cy="50" r="37.5" fill="url(#ded-grad)" stroke="black" strokeWidth="3.5" />
              <circle cx="50" cy="50" r="37.5" fill="url(#ded-weave)" />
              
              {/* Concentric red dashed sewing outline inside sphere */}
              <circle cx="50" cy="50" r="32" stroke="#EF4444" strokeWidth="1.2" strokeDasharray="3,2" fill="none" />

              {/* 8-Ball White canvas patch in center */}
              <circle cx="50" cy="50" r="21" fill="white" stroke="black" strokeWidth="2.5" />
              <circle cx="50" cy="50" r="21" fill="url(#ded-weave)" opacity="0.4" />
              
              {/* Felt cross bandaid on cheek */}
              <path d="M22,22 L38,38 M38,22 L22,38" stroke="#FDA4AF" strokeWidth="6" strokeLinecap="round" />
              <path d="M22,22 L38,38 M38,22 L22,38" stroke="black" strokeWidth="1.5" strokeDasharray="1.5 2" />
              
              {/* Dizzy X_X eyes */}
              <path d="M37,45 L45,53 M45,45 L37,53" stroke="black" strokeWidth="4" strokeLinecap="round" />
              <path d="M55,45 L63,53 M63,45 L55,53" stroke="black" strokeWidth="4" strokeLinecap="round" />
              
              {/* Stitched horizontal mouth */}
              <path d="M38,62 L62,62" stroke="black" strokeWidth="3" strokeLinecap="round" />
              <path d="M44,57 L44,67 M50,57 L50,67 M56,57 L56,67" stroke="black" strokeWidth="2" />
              
              {/* Cute gold embroidered halo floating */}
              <ellipse cx="50" cy="9" rx="14" ry="4" stroke="#FFF01F" strokeWidth="3.5" fill="none" />
              <ellipse cx="50" cy="9" rx="14" ry="4" stroke="black" strokeWidth="1" fill="none" />
            </g>
          </svg>
        );

      case 'maddd':
        // Angry crimson fuming round bomb patch
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="mad-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F43F5E" />
                <stop offset="100%" stopColor="#9F1239" />
              </linearGradient>
              <pattern id="mad-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="mad-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#mad-patch-shadow)">
              {/* White stitching backing and fuse sleeve */}
              <circle cx="50" cy="52" r="39" fill="white" />
              <rect x="38" y="13" width="24" height="13" rx="4" fill="white" />
              <circle cx="50" cy="52" r="39" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" fill="none" />
              
              {/* Fuse Collar (black metal ring) */}
              <rect x="42" y="16" width="16" height="8" fill="black" stroke="black" strokeWidth="2.5" />
              <path d="M50,16 Q54,5 65,7" stroke="black" strokeWidth="3.2" fill="none" strokeLinecap="round" />
              
              {/* Lit fuse golden spark */}
              <circle cx="67" cy="6" r="4.5" fill="#FFF01F" stroke="black" strokeWidth="1.5" />
              
              {/* Bomb Round Body (Deep Red canvas fabric) */}
              <circle cx="50" cy="52" r="35" fill="url(#mad-grad)" stroke="black" strokeWidth="3.5" />
              <circle cx="50" cy="52" r="35" fill="url(#mad-weave)" />
              
              {/* Inside white sewing dashed line */}
              <circle cx="50" cy="52" r="29" stroke="white" strokeWidth="1.2" strokeDasharray="3,2" fill="none" />

              {/* Steam puffs stitched on side (felt pieces) */}
              <path d="M11,40 C6,40 8,30 14,35 Q18,38 11,40 Z" fill="white" stroke="black" strokeWidth="2" />
              <path d="M89,40 C94,40 92,30 86,35 Q82,38 89,40 Z" fill="white" stroke="black" strokeWidth="2" />

              {/* Angle anger vein pop dynamic stitch (💢) */}
              <path d="M72,25 L78,25 M75,22 L75,28 M68,28 L74,28 M71,25 L71,31" stroke="#FFF01F" strokeWidth="3" strokeLinecap="round" />

              {/* Angy slanted eyebrows */}
              <path d="M23,37 L41,43" stroke="black" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M77,37 L59,43" stroke="black" strokeWidth="5.5" strokeLinecap="round" />
              
              {/* White glaring slit eyes */}
              <polygon points="26,44 40,46 36,52 26,50" fill="white" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
              <polygon points="74,44 60,46 64,52 74,50" fill="white" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
              
              {/* Furious grinding teeth */}
              <rect x="36" y="58" width="28" height="11" fill="#EF4444" stroke="black" strokeWidth="2.5" />
              <path d="M36,63.5 L64,63.5" stroke="black" strokeWidth="1.8" />
              <path d="M42,58 L42,69 M48,58 L48,69 M54,58 L54,69 M60,58 L60,69" stroke="black" strokeWidth="1.8" />
            </g>
          </svg>
        );

      case 'blessed':
        // A cute cloud and beautiful cyber Y2K pastel rainbow, gold halo & stars
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bls-grad-rainbow1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#C7D2FE" />
              </linearGradient>
              <linearGradient id="bls-grad-rainbow2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFF01F" />
                <stop offset="100%" stopColor="#6EE7B7" />
              </linearGradient>
              <linearGradient id="bls-grad-halo" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFE01F" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
              <pattern id="bls-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="bls-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#bls-patch-shadow)">
              {/* White base block and cloud backing */}
              <path d="M12,45 C12,45 20,28 50,32 C80,28 88,45 88,45 C88,45 92,60 81,69 C70,78 30,78 19,69 C8,60 12,45 12,45 Z" fill="white" />
              <path d="M12,45 C12,45 20,28 50,32 C80,28 88,45 88,45 C88,45 92,60 81,69 C70,78 30,78 19,69 C8,60 12,45 12,45 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" />
              
              {/* Embroidered Rainbow Arch bands in backdrop */}
              <path d="M22,76 Q50,44 78,76" stroke="url(#bls-grad-rainbow1)" strokeWidth="11" fill="none" strokeLinecap="round" />
              <path d="M28,78 Q50,54 72,78" stroke="url(#bls-grad-rainbow2)" strokeWidth="5" fill="none" strokeLinecap="round" />

              {/* Halo Ring (Gold thread stitch line) */}
              <ellipse cx="50" cy="22" rx="18" ry="5.5" fill="none" stroke="url(#bls-grad-halo)" strokeWidth="4.5" />
              <ellipse cx="50" cy="22" rx="18" ry="5.5" fill="none" stroke="black" strokeWidth="1.2" />
              
              {/* Fluffy White Cloud (Felt fabric patch) */}
              <path d="M24,66 C18,66 14,60 16,53 C18,46 26,45 30,48 C34,42 44,38 52,40 C60,38 68,41 71,48 C76,45 84,47 85,54 C86,60 82,66 76,66 Z" fill="#F8FAFC" stroke="black" strokeWidth="3" strokeLinejoin="round" />
              <path d="M24,66 C18,66 14,60 16,53 C18,46 26,45 30,48 C34,42 44,38 52,40 C60,38 68,41 71,48 C76,45 84,47 85,54 C86,60 82,66 76,66 Z" fill="url(#bls-weave)" />
              
              {/* Cloud inner cyan dashed outline stitches */}
              <path d="M25,60 C21,60 19,56 20,52 C21,48 26,47 29,50 C33,45 42,41 49,43" stroke="#22D3EE" strokeWidth="1.2" strokeDasharray="2,1.5" fill="none" />

              {/* Serene sleeping eyes with small eyelashes */}
              <path d="M33,52 Q38,56 43,52" stroke="black" strokeWidth="3.2" strokeLinecap="round" fill="none" />
              <path d="M57,52 Q62,56 67,52" stroke="black" strokeWidth="3.2" strokeLinecap="round" fill="none" />
              
              {/* Blushing mint-green cheek dots */}
              <ellipse cx="29" cy="58" rx="4" ry="2.5" fill="#5DCAA5" />
              <ellipse cx="71" cy="58" rx="4" ry="2.5" fill="#5DCAA5" />

              {/* Serene tiny smile */}
              <path d="M48,58 Q50,61 52,58" stroke="black" strokeWidth="3" strokeLinecap="round" fill="none" />
            </g>
          </svg>
        );

      case 'sad':
        // A cute weeping cobalt to azure teardrop with starry cry eyes and cozy yellow teddy bear print
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="sad-grad-body" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#1E40AF" />
              </linearGradient>
              <pattern id="sad-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="sad-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#sad-patch-shadow)">
              {/* White background contour */}
              <path d="M50,9 C50,9 87,47 87,68 C87,88 71,99 50,99 C29,99 13,88 13,68 C13,47 50,9 50,9 Z" fill="white" />
              <path d="M50,9 C50,9 87,47 87,68 C87,88 71,99 50,99 C29,99 13,88 13,68 C13,47 50,9 50,9 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" />
              
              {/* Tear Main Body (Cobalt felt piece with mesh) */}
              <path d="M50,13 C50,13 83,49 83,68 C83,85 69,95 50,95 C31,95 17,85 17,68 C17,49 50,13 50,13 Z" fill="url(#sad-grad-body)" stroke="black" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M50,13 C50,13 83,49 83,68 C83,85 69,95 50,95 C31,95 17,85 17,68 C17,49 50,13 50,13 Z" fill="url(#sad-weave)" />
              
              {/* Light blue border stitches inset */}
              <path d="M50,23 C50,23 75,53 75,68 C75,80 64,88 50,88 C36,88 25,80 25,68 C25,53 50,23 50,23 Z" stroke="#93C5FD" strokeWidth="1.2" strokeDasharray="3,2" fill="none" />

              {/* Watery star eyes, heavily outlined */}
              <circle cx="35" cy="62" r="10.5" fill="white" stroke="black" strokeWidth="3" />
              <polygon points="35,56 37,59 40,59 38,61 39,64 35,63 31,64 32,61 30,59 33,59" fill="black" />
              <circle cx="32" cy="63" r="1" fill="black" />

              <circle cx="65" cy="62" r="10.5" fill="white" stroke="black" strokeWidth="3" />
              <polygon points="65,56 67,59 70,59 68,61 69,64 65,63 61,64 62,61 60,59 63,59" fill="black" />
              <circle cx="62" cy="63" r="1" fill="black" />

              {/* Gushing tears (light-blue running stitch streams) */}
              <path d="M35,72 L35,93" stroke="#60A5FA" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M35,72 L35,93" stroke="black" strokeWidth="1" strokeDasharray="2,3" />
              
              <path d="M65,72 L65,93" stroke="#60A5FA" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M65,72 L65,93" stroke="black" strokeWidth="1" strokeDasharray="2,3" />

              {/* Sad curved mouth - thick stitch */}
              <path d="M43,76 Q50,71 57,76" stroke="black" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              
              {/* Cute heart-bandage on forehead */}
              <g transform="translate(42, 38) rotate(-10) scale(0.6)">
                <rect x="0" y="0" width="24" height="12" rx="3" fill="#FFF01F" stroke="black" strokeWidth="2" />
                <path d="M12,3 C12,2 10,1 9,2 C8,3 9,5 12,7 C15,5 16,3 15,2 C14,1 12,2 12,3 Z" fill="#EF4444" />
              </g>

              {/* Floating pink sparkly helper stars */}
              <polygon points="85,35 87,38 90,38 88,40 89,43 85,41 81,43 82,40 80,38 83,38" fill="#F472B6" />
            </g>
          </svg>
        );

      case 'spicy':
        // Feisty red hot chili pepper with long sassy eyelashes, wearing flame bandana, sparking Y2K flares
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="spi-grad-red" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#991B1B" />
              </linearGradient>
              <pattern id="spi-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="spi-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#spi-patch-shadow)">
              {/* White contour outline backing */}
              <path d="M20,28 C28,14 83,21 79,48 C75,74 59,96 50,96 C41,96 16,80 20,28 Z" fill="white" />
              <path d="M50,18 C46,18 41,5 34,9 L38,20 Z" fill="white" />
              <path d="M20,28 C28,14 83,21 79,48 C75,74 59,96 50,96 C41,96 16,80 20,28 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" fill="none" />
              
              {/* Green cozy chili stem rope */}
              <path d="M50,18 C46,18 42,6 36,10" stroke="#10B981" strokeWidth="5.5" strokeLinecap="round" />

              {/* Sassy Chili Body (Glossy felted red canvas) */}
              <path d="M24,30 C32,18 78,25 74,48 C70,72 55,93 50,93 C45,93 22,78 24,30 Z" fill="url(#spi-grad-red)" stroke="black" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M24,30 C32,18 78,25 74,48 C70,72 55,93 50,93 C45,93 22,78 24,30 Z" fill="url(#spi-weave)" />
              
              {/* Inside white line stitching */}
              <path d="M30,36 C36,25 71,29 68,48" stroke="white" strokeWidth="1.2" strokeDasharray="3,2" fill="none" />

              {/* Retro Purple Headband around stem */}
              <path d="M38,27 Q50,23 62,29" stroke="#A855F7" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M32,29 Q50,22 66,32" stroke="black" strokeWidth="1.2" strokeLinecap="round" />

              {/* Glaring sassy heavy eyes (Star-shaped yellow pupils & embroidered eyelashes) */}
              <path d="M33,42 L45,38 L41,48 Z" fill="#FFF01F" stroke="black" strokeWidth="2.5" />
              <path d="M31,40 L26,36 M34,38 L30,32" stroke="black" strokeWidth="2.5" strokeLinecap="round" /> {/* Sassy Lashes! */}
              
              <path d="M65,42 L53,38 L57,48 Z" fill="#FFF01F" stroke="black" strokeWidth="2.5" />
              <path d="M67,40 L72,36 M64,38 L68,32" stroke="black" strokeWidth="2.5" strokeLinecap="round" />

              {/* Hot blushing cheek spots */}
              <ellipse cx="32" cy="54" rx="3" ry="1" fill="#EF4444" />
              <ellipse cx="66" cy="55" rx="3" ry="1" fill="#EF4444" />
              
              {/* Sassy mouth yelling fuming heat */}
              <path d="M41,63 Q50,75 57,63 L41,63 Z" fill="black" stroke="black" strokeWidth="2.5" strokeLinecap="round" />
              
              {/* Gold sparkles */}
              <polygon points="61,67 65,73 71,71 67,65" fill="#FFF01F" stroke="black" strokeWidth="1" />
            </g>
          </svg>
        );

      case 'anxious':
        // Jittery custard yellow jelly blob patch with shiver indicators
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="anx-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="100%" stopColor="#FCD34D" />
              </linearGradient>
              <pattern id="anx-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="anx-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#anx-patch-shadow)">
              {/* White backing contour with extra waving */}
              <path d="M48,11 C54,9 60,13 66,11 C72,13 76,19 80,23 C84,27 82,35 84,41 C86,47 82,53 84,59 C82,65 84,73 80,77 C76,81 70,79 64,83 C58,83 52,81 46,83 C40,81 34,83 30,77 C26,73 28,65 26,59 C24,53 26,47 26,41 C24,35 26,27 30,23 C34,19 40,21 46,17 T48,11 Z" fill="white" />
              <path d="M48,11 C54,9 60,13 66,11 C72,13 76,19 80,23 C84,27 82,35 84,41 C86,47 82,53 84,59 C82,65 84,73 80,77 C76,81 70,79 64,83 C58,83 52,81 46,83 C40,81 34,83 30,77 C26,73 28,65 26,59 C24,53 26,47 26,41 C24,35 26,27 30,23 C34,19 40,21 46,17 T48,11 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" fill="none" />
              
              {/* Waving gel blob body (custard orange-yellow cloth) */}
              <path d="M50,14 C56,12 62,16 68,14 C74,16 78,22 82,26 C86,30 84,38 86,44 C88,50 84,56 86,62 C84,68 86,76 82,80 C78,84 72,82 66,86 C60,86 54,84 48,86 C42,84 36,86 32,82 C28,78 30,70 28,64 C26,58 28,52 28,46 C26,40 28,32 32,28 C36,24 42,26 48,22 T50,14 Z" fill="url(#anx-grad)" stroke="black" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M50,14 C56,12 62,16 68,14 C74,16 78,22 82,26 C86,30 84,38 86,44 C88,50 84,56 86,62 C84,68 86,76 82,80 C78,84 72,82 66,86 C60,86 54,84 48,86 C42,84 36,86 32,82 C28,78 30,70 28,64 C26,58 28,52 28,46 C26,40 28,32 32,28 C36,24 42,26 48,22 T50,14 Z" fill="url(#anx-weave)" opacity="1.0" />
              
              {/* Worried spiral eyes (Classic stitched swirl texture) */}
              <path d="M30,42 A6,6 0 1,1 36,44 A4,4 0 1,1 34,42" stroke="black" strokeWidth="2.8" fill="none" />
              <path d="M58,42 A6,6 0 1,1 64,44 A4,4 0 1,1 62,42" stroke="black" strokeWidth="2.8" fill="none" />

              {/* Blue running stitch sweat drops */}
              <path d="M78,36 C80,44 76,42 74,40 C72,38 74,34 78,36 Z" fill="#38BDF8" stroke="black" strokeWidth="2.2" />
              <path d="M22,38 C24,46 20,44 18,42 C16,40 18,36 22,38 Z" fill="#38BDF8" stroke="black" strokeWidth="2.2" />

              {/* Chattering white teeth plate stamp */}
              <rect x="34" y="58" width="32" height="15" fill="white" stroke="black" strokeWidth="3" />
              <path d="M34,65 L66,65" stroke="black" strokeWidth="2" />
              <path d="M41,58 L41,73 M49,58 L49,73 M57,58 L57,73" stroke="black" strokeWidth="1.8" />
              
              {/* Forehead worry lines */}
              <path d="M42,28 Q50,33 58,28" stroke="black" strokeWidth="2" strokeLinecap="round" />

              {/* Outer classic bracket action vibration highlights */}
              <path d="M11,28 Q5,42 11,56 M89,28 Q95,42 89,56" stroke="black" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </g>
          </svg>
        );

      case 'rich':
        // Gorgeous Emerald badge patch with crown and dollar sign shades
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="rch-grad-badge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="rch-grad-gold" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFF01F" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <pattern id="rch-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="rch-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#rch-patch-shadow)">
              {/* White octagon patch backing */}
              <polygon points="50,7 79,13 93,42 79,71 50,77 21,71 7,42 21,13" fill="white" />
              <path d="M38,1 L50,14 L62,1 Z" fill="white" />
              <polygon points="50,7 79,13 93,42 79,71 50,77 21,71 7,42 21,13" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" />
              
              {/* Scalloped Emerald Badge Octagon (emerald green felt canvas) */}
              <polygon points="50,11 75,17 89,42 75,67 50,73 25,67 11,42 25,17" fill="url(#rch-grad-badge)" stroke="black" strokeWidth="3.5" strokeLinejoin="round" />
              <polygon points="50,11 75,17 89,42 75,67 50,73 25,67 11,42 25,17" fill="url(#rch-weave)" />
              
              {/* White outline running line details inside octagon */}
              <polygon points="50,16 71,21 83,42 71,63 50,68 29,63 17,42 29,21" stroke="white" strokeWidth="1.2" strokeDasharray="3,2" fill="none" />

              {/* Royal Gold Crown piece on top */}
              <g transform="translate(38, -3) rotate(8) scale(0.6)">
                <polygon points="10,30 15,10 25,22 35,10 40,30" fill="url(#rch-grad-gold)" stroke="black" strokeWidth="3" strokeLinejoin="round" />
                <polygon points="10,30 15,10 25,22 35,10 40,30" fill="url(#rch-weave)" />
                <rect x="10" y="27" width="30" height="4" fill="#EF4444" stroke="black" strokeWidth="1.5" />
                <circle cx="15" cy="10" r="2.5" fill="#38BDF8" stroke="black" strokeWidth="1" />
                <circle cx="25" cy="22" r="2" fill="white" stroke="black" strokeWidth="1" />
                <circle cx="35" cy="10" r="2.5" fill="#38BDF8" stroke="black" strokeWidth="1" />
              </g>

              {/* Glamorous Golden Dollar Sign Sunglasses Frame */}
              <rect x="22" y="32" width="24" height="20" rx="3" fill="white" stroke="black" strokeWidth="3.2" />
              <rect x="54" y="32" width="24" height="20" rx="3" fill="white" stroke="black" strokeWidth="3.2" />
              <path d="M46,42 L54,42" stroke="black" strokeWidth="4" />
              
              <rect x="24" y="34" width="20" height="16" fill="url(#rch-grad-gold)" stroke="black" strokeWidth="1.2" />
              <rect x="56" y="34" width="20" height="16" fill="url(#rch-grad-gold)" stroke="black" strokeWidth="1.2" />

              {/* Embroidered Green Dollar signs */}
              <text x="28" y="47" fill="#047857" fontSize="14" fontWeight="900" style={{ fontFamily: 'monospace' }}>$</text>
              <text x="60" y="47" fill="#047857" fontSize="14" fontWeight="900" style={{ fontFamily: 'monospace' }}>$</text>

              {/* Blush spots */}
              <ellipse cx="20" cy="56" rx="3" ry="1.2" fill="#F472B6" />
              <ellipse cx="80" cy="56" rx="3" ry="1.2" fill="#F472B6" />

              {/* Proud curved smirk */}
              <path d="M40,62 Q50,69 60,62" stroke="black" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              
              {/* Glistening gold companion sparkles */}
              <polygon points="12,14 14,18 18,18 15,20 17,24 12,22 7,24 9,20 6,18 10,18" fill="#FFF01F" stroke="black" strokeWidth="1" />
              <polygon points="82,72 84,76 88,76 85,78 87,82 82,80 77,82 79,78 76,76 80,76" fill="#FFF01F" stroke="black" strokeWidth="1" />
            </g>
          </svg>
        );

      case 'lonely':
        // Friendly periwinkle-lavender cute spirit ghost patch holding a magical star stick
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="lon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EEF2F6" />
                <stop offset="100%" stopColor="#C7D2FE" />
              </linearGradient>
              <pattern id="lon-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="lon-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#lon-patch-shadow)">
              {/* White background ghost outline backing */}
              <path d="M22,35 C22,15 78,15 78,35 C78,53 85,70 81,91 L70,82 L60,91 L50,82 L40,91 L30,82 L19,91 C15,70 22,53 22,35 Z" fill="white" />
              <path d="M12,58 L24,58 L20,68 Z" fill="white" />
              <path d="M22,35 C22,15 78,15 78,35 C78,53 85,70 81,91 L70,82 L60,91 L50,82 L40,91 L30,82 L19,91 C15,70 22,53 22,35 Z" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" fill="none" />
              
              {/* Ghost Body (Lavender felt weave canvas with scalloped base) */}
              <path d="M25,35 C25,17 75,17 75,35 C75,53 82,70 78,88 L70,82 L60,88 L50,82 L40,88 L30,82 L22,88 C18,70 25,53 25,35 Z" fill="url(#lon-grad)" stroke="black" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M25,35 C25,17 75,17 75,35 C75,53 82,70 78,88 L70,82 L60,88 L50,82 L40,88 L30,82 L22,88 C18,70 25,53 25,35 Z" fill="url(#lon-weave)" />
              
              {/* Inner blue running stitching frame tracing the ghost contour */}
              <path d="M30,36 C30,22 70,22 70,35 C70,49 76,64 73,79 L60,74 L50,79" stroke="#6366F1" strokeWidth="1.2" strokeDasharray="3,2" fill="none" />

              {/* Midnight blue large embroidered eyes */}
              <circle cx="38" cy="42" r="8.5" fill="#1E293B" stroke="black" strokeWidth="2.5" />
              <circle cx="62" cy="42" r="8.5" fill="#1E293B" stroke="black" strokeWidth="2.5" />
              
              {/* White pupils in starry thread */}
              <circle cx="36" cy="40" r="2.5" fill="white" />
              <circle cx="64" cy="40" r="2.5" fill="white" />

              {/* Single blue cosmic tear running down */}
              <path d="M38,50 L38,58" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="38" cy="59" r="1.2" fill="white" />

              {/* Soft cute pink pastel cheeks */}
              <ellipse cx="29" cy="51" rx="3.5" ry="1.5" fill="#FDA4AF" />
              <ellipse cx="71" cy="51" rx="3.5" ry="1.5" fill="#FDA4AF" />

              {/* Tiny curved neutral line mouth */}
              <path d="M47,54 Q50,51 53,54" stroke="black" strokeWidth="2.5" strokeLinecap="round" fill="none" />

              {/* Holds a cute little wizard gold star-wand */}
              <g transform="translate(14, 55) rotate(-20) scale(0.65)">
                <line x1="10" y1="30" x2="10" y2="10" stroke="black" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="10" y1="30" x2="10" y2="10" stroke="#FFF01F" strokeWidth="2" strokeLinecap="round" />
                <polygon points="10,2 13,8 19,8 15,11 17,16 10,13 3,16 5,11 1,8 7,8" fill="#FFF01F" stroke="black" strokeWidth="1.5" />
              </g>

              {/* Magic star companion bubble */}
              <polygon points="82,24 84,28 88,28 85,30 87,34 82,32 77,34 79,30 76,28 80,28" fill="#C084FC" stroke="black" strokeWidth="1.2" />
            </g>
          </svg>
        );

      case 'brainrot':
        // Chunky cute retro bubblegum-pink CRT iMac G3 style monitor
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="brn-grad-monitor" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
              <linearGradient id="brn-grad-screen" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#0891B2" />
              </linearGradient>
              <pattern id="brn-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#fff" strokeWidth="0.4" opacity="0.15" />
              </pattern>
              <filter id="brn-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#brn-patch-shadow)">
              {/* White monitor backup border contours */}
              <rect x="11" y="19" width="78" height="62" rx="14" fill="white" />
              <path d="M40,22 L24,5 L30,3" fill="white" />
              <path d="M60,22 L76,5 L70,3" fill="white" />
              <rect x="11" y="19" width="78" height="62" rx="14" stroke="#E2E8F0" strokeWidth="1.5" strokeDasharray="2,1" fill="none" />
              
              {/* TV metal rabbit wire antennas */}
              <path d="M40,22 L24,8" stroke="black" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="23" cy="7" r="4" fill="#FFF01F" stroke="black" strokeWidth="1.5" />
              
              <path d="M60,22 L76,8" stroke="black" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="77" cy="7" r="4" fill="#FFF01F" stroke="black" strokeWidth="1.5" />

              {/* Retro Monitor Case (Translucent woven pink frame) */}
              <rect x="14" y="22" width="72" height="56" rx="10" fill="url(#brn-grad-monitor)" stroke="black" strokeWidth="3.5" />
              <rect x="14" y="22" width="72" height="56" rx="10" fill="url(#brn-weave)" />
              
              {/* White running stitch highlight on frame */}
              <path d="M19,27 Q50,23 81,27" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4,2" />

              {/* Inner glowing cyber cyan screen overlay */}
              <rect x="22" y="28" width="56" height="42" rx="5" fill="url(#brn-grad-screen)" stroke="black" strokeWidth="2.5" />
              <rect x="22" y="28" width="56" height="42" rx="5" fill="url(#brn-weave)" opacity="0.6" />
              
              {/* Screen CRT dashed static bands */}
              <path d="M22,34 L78,34 M22,46 L78,46 M22,58 L78,58" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.6" />
              
              {/* UWU style glitch cross eyes */}
              <path d="M30,36 L38,44 M38,36 L30,44" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M62,36 L70,44 M70,36 L62,44" stroke="white" strokeWidth="3.5" strokeLinecap="round" />

              {/* Cat line-smile mouth */}
              <path d="M44,53 C46,55.5 48,55.5 50,53 C52,55.5 54,55.5 56,53" stroke="white" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              <path d="M47,54 C47,60 53,60 53,54 Z" fill="#FDA4AF" stroke="black" strokeWidth="1.2" />

              {/* Tiny yellow floppy disk sticker */}
              <g transform="translate(68, 52) scale(0.65)">
                <rect x="0" y="0" width="20" height="20" fill="#FFF01F" stroke="black" strokeWidth="1.5" />
                <rect x="4" y="0" width="12" height="6" fill="white" stroke="black" strokeWidth="1" />
                <rect x="5" y="12" width="10" height="8" fill="#F43F5E" stroke="black" strokeWidth="1" />
              </g>
            </g>
          </svg>
        );

      default:
        // Fallback default smiling yellow circle patch (matching user uploaded patch exactly!)
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="smiley-patch-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="none" />
                <path d="M 0,2 L 4,2 M 2,0 L 2,4" stroke="#000000" strokeWidth="0.4" opacity="0.14" />
                <path d="M 0,0 L 4,4" stroke="#ffffff" strokeWidth="0.4" opacity="0.18" />
              </pattern>
              <filter id="default-patch-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feDropShadow dx="2.5" dy="3.5" stdDeviation="0.4" floodColor="#000000" floodOpacity="0.85" />
              </filter>
            </defs>
            <g filter="url(#default-patch-shadow)">
              {/* Outer white felt border base */}
              <circle cx="50" cy="50" r="45" fill="white" />
              
              {/* Embroidered Yellow Stitch Ring (Wide Satin Overlock edge matching the picture) */}
              <circle cx="50" cy="50" r="42.5" stroke="#FFF01F" strokeWidth="5.5" fill="none" />
              <circle cx="50" cy="50" r="42.5" stroke="black" strokeWidth="5.5" strokeDasharray="1.5,1.5" fill="none" />
              
              {/* Inner Black Stitch line */}
              <circle cx="50" cy="50" r="37" stroke="black" strokeWidth="3" fill="none" />
              <circle cx="50" cy="50" r="37" stroke="#FFFCEB" strokeWidth="1.2" strokeDasharray="2,2" fill="none" />
              
              {/* Main Smiley Face fabric circle */}
              <circle cx="50" cy="50" r="36" fill="#FBBF24" />
              <circle cx="50" cy="50" r="36" fill="url(#smiley-patch-weave)" />
              
              {/* Classic Embroidered Pill-shaped Eyes (Stitched vertical pills exactly like the image) */}
              <ellipse cx="38" cy="40" rx="5" ry="8.5" fill="black" stroke="black" strokeWidth="1" />
              <path d="M38,32 L38,48" stroke="#1D1D1D" strokeWidth="1.5" strokeDasharray="1.5,1.5" />
              
              <ellipse cx="62" cy="40" rx="5" ry="8.5" fill="black" stroke="black" strokeWidth="1" />
              <path d="M62,32 L62,48" stroke="#1D1D1D" strokeWidth="1.5" strokeDasharray="1.5,1.5" />
              
              {/* Classic wide happy curved stitched mouth with smiley serifs exactly like the image */}
              <path d="M26,56 C26,56 31,76 50,76 C69,76 74,56 74,56" stroke="black" strokeWidth="5.5" strokeLinecap="round" fill="none" />
              <path d="M26,56 C26,56 31,76 50,76 C69,76 74,56 74,56" stroke="#1D1D1D" strokeWidth="2.5" strokeDasharray="2,1.5" fill="none" />
              {/* Left Serif serif */}
              <path d="M21,54 Q25,56 29,54" stroke="black" strokeWidth="4" strokeLinecap="round" />
              {/* Right Serif serif */}
              <path d="M79,54 Q75,56 71,54" stroke="black" strokeWidth="4" strokeLinecap="round" />
            </g>
          </svg>
        );
    }
  };

  return (
    <div className={`inline-flex items-center justify-center flex-shrink-0 select-none ${selectedSize} ${className}`}>
      {renderStickerSVG()}
    </div>
  );
}
