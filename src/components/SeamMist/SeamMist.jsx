import './SeamMist.css';

export default function SeamMist() {
  return (
    <div className="seam-mist-anchor" aria-hidden="true">
      <div className="seam-mist">
        {/* Deep smoky shadow feather — melts Hero & About beneath the wisps */}
        <div className="seam-mist-base" />

        {/* Asymmetric sculpting: darker over left knight cloak & right edge,
            softer fog pooling higher in the open center/right valley */}
        <div className="seam-mist-sculpt" />

        {/* Back drifting fog bank — oversized smoky slate-charcoal & muted dark plum ellipses */}
        <div className="seam-mist-track seam-mist-track-back">
          <div className="seam-mist-tile seam-mist-tile-back" />
          <div className="seam-mist-tile seam-mist-tile-back" />
        </div>

        {/* Front drifting fog bank — faint grey-lavender / cool stone-grey wisps (0.06 - 0.12) */}
        <div className="seam-mist-track seam-mist-track-front">
          <div className="seam-mist-tile seam-mist-tile-front" />
          <div className="seam-mist-tile seam-mist-tile-front" />
        </div>

        {/* Ultra-faint static SVG haze grain (soft-light, never brightens shadows) */}
        <svg
          className="seam-mist-grain"
          viewBox="0 0 1200 320"
          preserveAspectRatio="none"
          focusable="false"
        >
          <defs>
            <filter
              id="seam-mist-dust"
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.007 0.026"
                numOctaves="2"
                seed="19"
              />
              <feColorMatrix
                type="matrix"
                values="
                  0.42 0 0 0 0.12
                  0 0.42 0 0 0.12
                  0 0 0.46 0 0.14
                  0 0 0 0.48 -0.10
                "
              />
            </filter>
          </defs>
          <rect width="1200" height="320" filter="url(#seam-mist-dust)" />
        </svg>
      </div>
    </div>
  );
}
