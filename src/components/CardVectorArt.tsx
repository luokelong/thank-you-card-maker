import type { CardThemePalette } from '../data/cardPresets';
import type { MotifId } from '../types/print';

interface CalligraphyScriptProps {
  cx: number;
  cy: number;
  scale: number;
  stroke: string;
  flourishStroke: string;
}

/**
 * Hand-crafted pure vector SVG calligraphy wordmark ("thank you") with
 * delicate entry and exit swash flourishes. Built exclusively from flat
 * cubic Bezier strokes for 100% offline svg2pdf.js fidelity.
 * Natural local span: x in [-168, 168] (336 pt wide), y in [-26, 26].
 */
export function ThankYouCalligraphyMark({
  cx,
  cy,
  scale,
  stroke,
  flourishStroke,
}: CalligraphyScriptProps) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale}) translate(4 0)`}>
      {/* Left entry flourish flowing into t crossbar */}
      <path
        d="M -166 -4 C -153 -16 -138 -15 -125 -9 C -115 -5 -105 -11 -88 -13"
        fill="none"
        stroke={flourishStroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Right exit flourish sweeping gracefully from u */}
      <path
        d="M 94 -1 C 107 -10 121 -11 134 -6 C 145 -2 156 -6 165 -12"
        fill="none"
        stroke={flourishStroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Primary fluid cursive letterform skeleton: t-h-a-n-k  y-o-u */}
      <g
        fill="none"
        stroke={stroke}
        strokeWidth={2.05}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* t stem */}
        <path d="M -94 -24 C -97 -14 -101 -2 -102 5 C -103 9 -97 9 -90 2" />

        {/* h ascender loop & arch */}
        <path d="M -90 2 C -85 -8 -78 -19 -78 -24 C -78 -27 -83 -26 -85 -20 C -88 -11 -90 0 -90 8" />
        <path d="M -88 2 C -84 -5 -79 -7 -75 -5 C -73 -3 -75 4 -75 7 C -75 9 -70 8 -66 3" />

        {/* a bowl & downstroke */}
        <path d="M -53 -4 C -57 -8 -64 -6 -66 1 C -67 7 -61 9 -55 4 C -53 2 -52 -1 -52 -4" />
        <path d="M -52 -5 C -53 0 -54 5 -53 7 C -52 9 -48 7 -44 2" />

        {/* n double arch */}
        <path d="M -44 2 C -42 -2 -40 -6 -40 -6 L -43 7" />
        <path d="M -42 2 C -38 -5 -32 -7 -29 -4 C -27 -2 -29 4 -29 7 C -29 9 -25 8 -21 2" />

        {/* k ascender loop, ribbon bow & leg */}
        <path d="M -21 2 C -16 -8 -9 -19 -9 -24 C -9 -27 -14 -26 -16 -20 C -19 -11 -21 0 -22 8" />
        <path d="M -20 1 C -16 -4 -11 -8 -8 -6 C -6 -4 -10 0 -15 0 C -12 2 -10 6 -8 7 C -6 9 -2 7 1 2" />

        {/* y cup & descender loop */}
        <path d="M 15 -2 C 17 -6 20 -7 19 -2 C 18 3 18 8 22 7 C 26 6 29 0 31 -5" />
        <path d="M 31 -5 C 29 4 26 16 22 22 C 19 26 15 24 16 20 C 18 14 27 8 38 1" />

        {/* o oval with calligraphic exit knot */}
        <path d="M 54 -4 C 50 -8 42 -6 40 1 C 39 7 45 9 51 6 C 56 3 57 -3 53 -5 C 51 -6 50 -2 54 -1 C 57 0 61 -2 64 -4" />

        {/* u double cup */}
        <path d="M 64 -4 C 63 1 62 6 65 7 C 69 8 74 3 77 -4" />
        <path d="M 77 -4 C 76 1 75 6 78 7 C 82 8 88 3 94 -1" />
      </g>

      {/* Subtle pointed-pen downstroke shading for authentic calligraphic rhythm */}
      <g
        fill="none"
        stroke={stroke}
        strokeWidth={3.15}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M -95 -20 C -98 -11 -101 -2 -102 4" />
        <path d="M -86 -18 C -88 -9 -90 0 -90 6" />
        <path d="M -75 -4 C -74 0 -75 4 -75 6" />
        <path d="M -65 -1 C -66 2 -65 5 -62 6" />
        <path d="M -52 -4 C -53 0 -54 4 -53 6" />
        <path d="M -41 -4 L -43 5" />
        <path d="M -29 -3 C -28 0 -29 4 -29 6" />
        <path d="M -17 -18 C -19 -9 -21 0 -22 6" />
        <path d="M -14 1 C -12 3 -10 5 -8 6" />
        <path d="M 19 -4 C 18 0 18 4 20 6" />
        <path d="M 31 -4 C 29 4 26 14 23 20" />
        <path d="M 42 -2 C 40 1 40 5 43 6" />
        <path d="M 64 -3 C 63 1 63 4 64 6" />
        <path d="M 77 -3 C 76 1 76 4 77 6" />
      </g>
    </g>
  );
}

interface CustomFlourishesProps {
  cx: number;
  cy: number;
  halfTextWidth: number;
  scale: number;
  stroke: string;
}

/**
 * Matching calligraphic side swashes for user-customized headings in Calligraphy style.
 */
export function CalligraphicSideFlourishes({
  cx,
  cy,
  halfTextWidth,
  scale,
  stroke,
}: CustomFlourishesProps) {
  const offset = halfTextWidth + 10 * scale;
  const swashW = 36 * scale;
  return (
    <g
      fill="none"
      stroke={stroke}
      strokeWidth={1.15 * scale}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d={`M ${cx - offset - swashW} ${cy + 1.5 * scale} C ${cx - offset - swashW * 0.72} ${cy - 6.5 * scale} ${cx - offset - swashW * 0.34} ${cy - 4.5 * scale} ${cx - offset} ${cy - 1 * scale}`}
      />
      <path
        d={`M ${cx + offset} ${cy - 1 * scale} C ${cx + offset + swashW * 0.34} ${cy - 5.5 * scale} ${cx + offset + swashW * 0.72} ${cy - 6 * scale} ${cx + offset + swashW} ${cy + 1.5 * scale}`}
      />
    </g>
  );
}

interface BotanicalMotifProps {
  motifId: MotifId;
  cx: number;
  cy: number;
  scale: number;
  palette: CardThemePalette;
}

/**
 * Pure vector botanical illustrations rendered exclusively with inline SVG attributes.
 * Centered at (cx, cy), natural bounding height ~34pt before scale.
 */
export function BotanicalMotif({
  motifId,
  cx,
  cy,
  scale,
  palette,
}: BotanicalMotifProps) {
  if (motifId === 'none') {
    return null;
  }

  const lineArt = palette.isLineArtMotif;

  if (motifId === 'cornflower') {
    return (
      <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
        {/* Slender curved botanical stem */}
        <path
          d="M -2 17 C -2 9 -1 2 3 -5"
          fill="none"
          stroke={palette.motifStemStroke}
          strokeWidth={1.25}
          strokeLinecap="round"
        />

        {/* Upper-left slender leaf */}
        <path
          d="M -1 6 C -5 2 -9 -2 -10 -7 C -6 -5 -3 -1 0 3 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={lineArt ? 1.1 : 0.75}
          strokeLinejoin="round"
        />

        {/* Lower-right graceful leaf */}
        <path
          d="M 0 10 C 4 8 9 5 11 1 C 7 2 3 4 0 7 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={lineArt ? 1.1 : 0.75}
          strokeLinejoin="round"
        />

        {/* Tiny green/navy calyx under blossom */}
        <path
          d="M 1 -5 C 2 -7 5 -7 6 -5 C 5 -3 2 -3 1 -5 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={0.9}
        />

        {/* Cornflower ruffled blossom (tilted slightly rightward like reference) */}
        <path
          d="M 1 -6 C -3 -8 -4 -13 -1 -15 C 0 -17 4 -18 7 -16 C 11 -16 13 -12 11 -8 C 10 -5 6 -4 1 -6 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifPetalFill}
          stroke={palette.motifPetalStroke}
          strokeWidth={1.15}
          strokeLinejoin="round"
        />

        {/* Subtle petal scallops & delicate inner ink detail */}
        <path
          d="M 2 -8 C 2 -11 3 -14 5 -15"
          fill="none"
          stroke={palette.motifPetalStroke}
          strokeWidth={0.8}
          strokeLinecap="round"
        />
        <path
          d="M 5 -7 C 6 -10 8 -13 9 -14"
          fill="none"
          stroke={palette.motifPetalStroke}
          strokeWidth={0.8}
          strokeLinecap="round"
        />
        <path
          d="M 0 -10 C 1 -12 1.5 -14 2.5 -15"
          fill="none"
          stroke={palette.motifPetalStroke}
          strokeWidth={0.75}
          strokeLinecap="round"
        />
      </g>
    );
  }

  if (motifId === 'olive-branch') {
    return (
      <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
        {/* Sweeping horizontal olive sprig */}
        <path
          d="M -22 3 C -10 -1 4 -2 21 -3"
          fill="none"
          stroke={palette.motifStemStroke}
          strokeWidth={1.15}
          strokeLinecap="round"
        />
        {/* Leaves alternating along branch */}
        <path
          d="M -13 1 C -15 -3 -14 -8 -10 -10 C -9 -6 -10 -2 -13 1 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <path
          d="M -9 1 C -8 5 -4 8 0 8 C -1 4 -5 1 -9 1 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <path
          d="M -1 -1 C -2 -6 0 -10 4 -12 C 5 -7 3 -3 -1 -1 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <path
          d="M 4 -1 C 6 3 10 6 14 5 C 12 1 8 -1 4 -1 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <path
          d="M 11 -2 C 12 -6 15 -9 19 -10 C 18 -6 15 -3 11 -2 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        {/* Tiny olive berries */}
        <circle
          cx={-4}
          cy={-4}
          r={2.1}
          fill={lineArt ? '#FFFFFF' : palette.motifPetalFill}
          stroke={palette.motifPetalStroke}
          strokeWidth={0.9}
        />
        <circle
          cx={8}
          cy={-5}
          r={2}
          fill={lineArt ? '#FFFFFF' : palette.motifPetalFill}
          stroke={palette.motifPetalStroke}
          strokeWidth={0.9}
        />
      </g>
    );
  }

  if (motifId === 'rosebud') {
    return (
      <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
        {/* Curved stem */}
        <path
          d="M -1 16 C -1 8 0 1 1 -5"
          fill="none"
          stroke={palette.motifStemStroke}
          strokeWidth={1.2}
          strokeLinecap="round"
        />
        {/* Left & right sepals/leaves */}
        <path
          d="M -1 8 C -6 6 -10 2 -10 -2 C -6 -2 -2 2 -1 6 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={1}
          strokeLinejoin="round"
        />
        <path
          d="M 0 10 C 5 9 9 6 10 2 C 6 2 2 5 0 8 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
          stroke={palette.motifStemStroke}
          strokeWidth={1}
          strokeLinejoin="round"
        />
        {/* Outer rosebud cup */}
        <path
          d="M 1 -4 C -5 -5 -7 -11 -3 -16 C -1 -14 0 -17 1 -17 C 2 -17 3 -14 5 -16 C 9 -11 7 -5 1 -4 Z"
          fill={lineArt ? '#FFFFFF' : palette.motifPetalFill}
          stroke={palette.motifPetalStroke}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        {/* Delicate inner petal fold */}
        <path
          d="M -2 -11 C 0 -9 2 -9 4 -11"
          fill="none"
          stroke={palette.motifPetalStroke}
          strokeWidth={0.85}
          strokeLinecap="round"
        />
        <path
          d="M -1 -14 C 1 -12 2 -13 3 -14"
          fill="none"
          stroke={palette.motifPetalStroke}
          strokeWidth={0.8}
          strokeLinecap="round"
        />
      </g>
    );
  }

  // Minimalist Floral Heart
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {/* Delicate flanking leaves */}
      <path
        d="M -10 2 C -15 0 -18 -3 -19 -6 C -15 -6 -12 -3 -10 0 Z"
        fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
        stroke={palette.motifStemStroke}
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      <path
        d="M 10 2 C 15 0 18 -3 19 -6 C 15 -6 12 -3 10 0 Z"
        fill={lineArt ? '#FFFFFF' : palette.motifLeafFill}
        stroke={palette.motifStemStroke}
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      {/* Hand-drawn minimalist heart */}
      <path
        d="M 0 10 C -5 5 -11 1 -11 -4 C -11 -8 -7.5 -11 -4 -10.5 C -2 -10.2 -0.6 -8.8 0 -7.4 C 0.6 -8.8 2 -10.2 4 -10.5 C 7.5 -11 11 -8 11 -4 C 11 1 5 5 0 10 Z"
        fill={lineArt ? '#FFFFFF' : palette.motifPetalFill}
        stroke={palette.motifPetalStroke}
        strokeWidth={1.15}
        strokeLinejoin="round"
      />
    </g>
  );
}
