import React from 'react';
import {
  LAYOUT_OPTIONS,
  THEME_OPTIONS,
  THEME_PALETTES,
  type CardThemePalette,
} from '../data/cardPresets';
import type {
  CardLayoutId,
  CutGuideStyle,
  HeadingStyle,
  HostTier,
  MotifId,
  PaperConfig,
  ThemeId,
} from '../types/print';
import {
  BotanicalMotif,
  CalligraphicSideFlourishes,
  ThankYouCalligraphyMark,
} from './CardVectorArt';

const SERIF_FONT = '"Times", Georgia, serif';
const SANS_FONT = '"Helvetica", Arial, sans-serif';
const MONO_FONT = '"Courier", monospace';

function estimateCharWidth(ch: string, fontSize: number, isSans: boolean): number {
  if (ch === ' ') return fontSize * (isSans ? 0.28 : 0.25);
  if ('iljtfrI1.,;:\'!|'.includes(ch)) return fontSize * (isSans ? 0.3 : 0.29);
  if ('mwMW@'.includes(ch)) return fontSize * (isSans ? 0.84 : 0.78);
  if (ch >= 'A' && ch <= 'Z') return fontSize * (isSans ? 0.68 : 0.65);
  if (ch >= '0' && ch <= '9') return fontSize * (isSans ? 0.56 : 0.52);
  if ('-–—/'.includes(ch)) return fontSize * 0.36;
  return fontSize * (isSans ? 0.53 : 0.47);
}

function estimateTextWidth(
  text: string,
  fontSize: number,
  isSans = false,
  letterSpacing = 0
): number {
  let width = 0;
  for (let i = 0; i < text.length; i += 1) {
    width += estimateCharWidth(text[i], fontSize, isSans);
  }
  if (text.length > 1 && letterSpacing > 0) {
    width += (text.length - 1) * letterSpacing;
  }
  return width * 1.04;
}

function wrapParagraphLines(
  rawText: string,
  maxWidth: number,
  fontSize: number,
  maxLines: number
): string[] {
  const paragraphs = rawText.replace(/\r\n/g, '\n').split('\n');
  const lines: string[] = [];

  for (let p = 0; p < paragraphs.length; p += 1) {
    const para = paragraphs[p].trim();
    if (!para) {
      if (lines.length > 0 && lines.length < maxLines) {
        lines.push('');
      }
      continue;
    }

    const words = para.split(/\s+/);
    let current = '';

    for (let w = 0; w < words.length; w += 1) {
      const word = words[w];
      const candidate = current ? `${current} ${word}` : word;
      if (estimateTextWidth(candidate, fontSize, false) <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          if (lines.length >= maxLines) {
            return clampFinalLine(lines, maxWidth, fontSize);
          }
        }
        // Handle single very long unbroken token gracefully
        if (estimateTextWidth(word, fontSize, false) > maxWidth) {
          let chunk = '';
          for (let c = 0; c < word.length; c += 1) {
            const nextChunk = chunk + word[c];
            if (estimateTextWidth(nextChunk, fontSize, false) <= maxWidth) {
              chunk = nextChunk;
            } else {
              if (chunk) {
                lines.push(chunk);
                if (lines.length >= maxLines) {
                  return clampFinalLine(lines, maxWidth, fontSize);
                }
              }
              chunk = word[c];
            }
          }
          current = chunk;
        } else {
          current = word;
        }
      }
    }

    if (current) {
      lines.push(current);
      if (lines.length >= maxLines) {
        return clampFinalLine(lines, maxWidth, fontSize);
      }
    }
  }

  return lines;
}

function clampFinalLine(
  lines: string[],
  maxWidth: number,
  fontSize: number
): string[] {
  if (lines.length === 0) return lines;
  const result = lines.slice();
  let last = result[result.length - 1].trimEnd();
  if (!last.endsWith('…')) {
    while (last.length > 3 && estimateTextWidth(`${last}…`, fontSize, false) > maxWidth) {
      last = last.slice(0, -1).trimEnd();
    }
    result[result.length - 1] = last;
  }
  return result;
}

function fitSingleLineFontSize(
  text: string,
  baseSize: number,
  minSize: number,
  maxWidth: number,
  isSans: boolean,
  letterSpacing: number
): number {
  let size = baseSize;
  while (size > minSize && estimateTextWidth(text, size, isSans, letterSpacing) > maxWidth) {
    size -= 0.75;
  }
  return Math.max(minSize, size);
}

interface CardSlot {
  x: number;
  y: number;
  w: number;
  h: number;
  isFolded: boolean;
}

function computeCardSlots(paper: PaperConfig, layoutId: CardLayoutId): {
  slots: CardSlot[];
  footerY: number;
} {
  const { widthPt, heightPt, marginPt } = paper;
  const innerW = widthPt - marginPt * 2;
  const footerY = heightPt - marginPt - 4;
  const topY = marginPt + 10;
  const usableH = footerY - 22 - topY;
  const gapY = 20;
  const outerGuideBuffer = 12;

  if (layoutId === 'flat-2up') {
    const cardH = Math.floor((usableH - gapY) / 2);
    const maxW = innerW - outerGuideBuffer * 2;
    // Preserve classic landscape flat stationery proportions (~1.42:1)
    const cardW = Math.min(maxW, Math.round(cardH * 1.42));
    const startX = (widthPt - cardW) / 2;
    const totalH = cardH * 2 + gapY;
    const startY = topY + (usableH - totalH) / 2;

    return {
      slots: [
        { x: startX, y: startY, w: cardW, h: cardH, isFolded: false },
        { x: startX, y: startY + cardH + gapY, w: cardW, h: cardH, isFolded: false },
      ],
      footerY,
    };
  }

  if (layoutId === 'folded-2up') {
    const cardH = Math.floor((usableH - gapY) / 2);
    const cardW = Math.floor(innerW - outerGuideBuffer * 2);
    const startX = (widthPt - cardW) / 2;
    const totalH = cardH * 2 + gapY;
    const startY = topY + (usableH - totalH) / 2;

    return {
      slots: [
        { x: startX, y: startY, w: cardW, h: cardH, isFolded: true },
        { x: startX, y: startY + cardH + gapY, w: cardW, h: cardH, isFolded: true },
      ],
      footerY,
    };
  }

  // flat-4up: 2 columns × 2 rows
  const gapX = 20;
  const cardW = Math.floor((innerW - outerGuideBuffer * 2 - gapX) / 2);
  const cardH = Math.floor((usableH - gapY) / 2);
  const totalW = cardW * 2 + gapX;
  const totalH = cardH * 2 + gapY;
  const startX = (widthPt - totalW) / 2;
  const startY = topY + (usableH - totalH) / 2;

  return {
    slots: [
      { x: startX, y: startY, w: cardW, h: cardH, isFolded: false },
      { x: startX + cardW + gapX, y: startY, w: cardW, h: cardH, isFolded: false },
      { x: startX, y: startY + cardH + gapY, w: cardW, h: cardH, isFolded: false },
      {
        x: startX + cardW + gapX,
        y: startY + cardH + gapY,
        w: cardW,
        h: cardH,
        isFolded: false,
      },
    ],
    footerY,
  };
}

interface CardFaceProps {
  x: number;
  y: number;
  w: number;
  h: number;
  isCompact: boolean;
  heading: string;
  headingStyle: HeadingStyle;
  message: string;
  closing: string;
  signature: string;
  motifId: MotifId;
  palette: CardThemePalette;
}

function CardFaceContent({
  x,
  y,
  w,
  h,
  isCompact,
  heading,
  headingStyle,
  message,
  closing,
  signature,
  motifId,
  palette,
}: CardFaceProps) {
  const cx = x + w / 2;
  const padX = isCompact ? Math.max(20, w * 0.1) : Math.max(44, w * 0.115);
  const padY = isCompact ? Math.max(20, h * 0.085) : Math.max(26, h * 0.095);
  const contentW = w - padX * 2;
  const innerH = h - padY * 2;

  const trimmedHeading = heading.trim();
  const trimmedMessage = message.trim();
  const trimmedClosing = closing.trim();
  const trimmedSignature = signature.trim();

  const isDefaultThankYou =
    headingStyle === 'calligraphy' && trimmedHeading.toLowerCase() === 'thank you';

  // Heading sizing
  const calligraphyScale = isCompact
    ? Math.min(0.62, (contentW + 10) / 336)
    : Math.min(0.94, (contentW + 18) / 336);
  const calligraphyBlockH = isCompact ? 34 : 48;

  const customHeadingText =
    headingStyle === 'modern-sans' ? trimmedHeading.toUpperCase() : trimmedHeading;
  const customHeadingLetterSpacing =
    headingStyle === 'modern-sans' ? 2.4 : headingStyle === 'editorial-serif' ? 0.9 : 0.3;
  const baseHeadingSize =
    headingStyle === 'modern-sans'
      ? isCompact
        ? 13.5
        : 17
      : headingStyle === 'editorial-serif'
        ? isCompact
          ? 20
          : 26
        : isCompact
          ? 21
          : 28;
  const maxHeadingTextW =
    headingStyle === 'calligraphy' ? contentW - (isCompact ? 54 : 84) : contentW;
  const computedHeadingSize = trimmedHeading
    ? fitSingleLineFontSize(
        customHeadingText,
        baseHeadingSize,
        isCompact ? 10 : 12,
        Math.max(80, maxHeadingTextW),
        headingStyle === 'modern-sans',
        customHeadingLetterSpacing
      )
    : 0;
  const headingBlockH = !trimmedHeading
    ? 0
    : isDefaultThankYou
      ? calligraphyBlockH
      : computedHeadingSize + (headingStyle === 'editorial-serif' ? 12 : 8);

  // Body prose sizing & adaptive line-height for longer notes
  const baseBodySize = isCompact ? 9.4 : 11.4;
  const bodySize =
    trimmedMessage.length > 290
      ? baseBodySize - (isCompact ? 0.9 : 0.8)
      : trimmedMessage.length > 210
        ? baseBodySize - (isCompact ? 0.45 : 0.35)
        : baseBodySize;
  const bodyLineH = bodySize * (isCompact ? 1.56 : 1.66);
  const maxBodyLines = isCompact ? 9 : 7;
  const messageLines = trimmedMessage
    ? wrapParagraphLines(trimmedMessage, contentW, bodySize, maxBodyLines)
    : [];
  const messageBlockH =
    messageLines.length > 0 ? messageLines.length * bodyLineH : 0;

  // Botanical motif sizing
  const hasMotif = motifId !== 'none';
  const motifScale = isCompact ? 0.78 : 1.02;
  const motifBlockH = hasMotif ? (isCompact ? 28 : 38) : 0;

  // Closing & signature sizing
  const closingSize = isCompact ? 9.4 : 11.4;
  const signatureSize = isCompact ? 9.8 : 11.8;
  const closingLineGap = isCompact ? 15 : 18;
  const hasClosing = Boolean(trimmedClosing);
  const hasSignature = Boolean(trimmedSignature);
  const signOffBlockH =
    hasClosing && hasSignature
      ? closingSize + closingLineGap
      : hasClosing || hasSignature
        ? closingSize + 4
        : 0;

  // Clean vertical rhythm gaps
  const gapAfterHeading =
    headingBlockH > 0 && (messageBlockH > 0 || hasMotif || signOffBlockH > 0)
      ? isCompact
        ? 14
        : 18
      : 0;
  const gapAfterMessage =
    messageBlockH > 0 && (hasMotif || signOffBlockH > 0)
      ? isCompact
        ? 14
        : 18
      : 0;
  const gapAfterMotif =
    hasMotif && signOffBlockH > 0 ? (isCompact ? 12 : 16) : 0;

  const totalContentH =
    headingBlockH +
    gapAfterHeading +
    messageBlockH +
    gapAfterMessage +
    motifBlockH +
    gapAfterMotif +
    signOffBlockH;

  // Optical vertical centering (slight upward lift feels balanced on fine cardstock)
  const opticalLift = Math.min(8, innerH * 0.025);
  let cursorY = y + padY + Math.max(0, (innerH - totalContentH) / 2 - opticalLift);

  const headingCenterY = cursorY + headingBlockH / 2;
  if (headingBlockH > 0) {
    cursorY += headingBlockH + gapAfterHeading;
  }

  const messageStartY = cursorY + bodySize * 0.85;
  if (messageBlockH > 0) {
    cursorY += messageBlockH + gapAfterMessage;
  }

  const motifCenterY = cursorY + motifBlockH / 2;
  if (hasMotif) {
    cursorY += motifBlockH + gapAfterMotif;
  }

  const closingY = cursorY + closingSize * 0.85;
  const signatureY = hasClosing ? closingY + closingLineGap : closingY;

  const customHeadingHalfWidth = trimmedHeading
    ? estimateTextWidth(
        customHeadingText,
        computedHeadingSize,
        headingStyle === 'modern-sans',
        customHeadingLetterSpacing
      ) / 2
    : 0;

  const fittedClosingSize = hasClosing
    ? fitSingleLineFontSize(trimmedClosing, closingSize, 8, contentW, false, 0.2)
    : closingSize;
  const fittedSignatureSize = hasSignature
    ? fitSingleLineFontSize(trimmedSignature, signatureSize, 8.5, contentW, false, 0.2)
    : signatureSize;

  return (
    <g>
      {/* Optional heritage inset frame for Classic Navy & Gold theme */}
      {palette.cardInnerInsetStroke ? (
        <rect
          x={x + (isCompact ? 10 : 14)}
          y={y + (isCompact ? 10 : 14)}
          width={w - (isCompact ? 20 : 28)}
          height={h - (isCompact ? 20 : 28)}
          fill="none"
          stroke={palette.cardInnerInsetStroke}
          strokeWidth={0.7}
        />
      ) : null}

      {/* Card Heading */}
      {trimmedHeading ? (
        isDefaultThankYou ? (
          <ThankYouCalligraphyMark
            cx={cx}
            cy={headingCenterY}
            scale={calligraphyScale}
            stroke={palette.headingStroke}
            flourishStroke={palette.flourishStroke}
          />
        ) : headingStyle === 'calligraphy' ? (
          <g>
            <CalligraphicSideFlourishes
              cx={cx}
              cy={headingCenterY + 1}
              halfTextWidth={customHeadingHalfWidth}
              scale={isCompact ? 0.68 : 0.92}
              stroke={palette.flourishStroke}
            />
            <text
              x={cx}
              y={headingCenterY + computedHeadingSize * 0.34}
              fill={palette.headingFill}
              fontFamily={SERIF_FONT}
              fontSize={computedHeadingSize}
              fontStyle="italic"
              fontWeight={400}
              letterSpacing={0.3}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {trimmedHeading}
            </text>
          </g>
        ) : headingStyle === 'editorial-serif' ? (
          <g>
            <text
              x={cx}
              y={headingCenterY + computedHeadingSize * 0.24}
              fill={palette.headingFill}
              fontFamily={SERIF_FONT}
              fontSize={computedHeadingSize}
              fontWeight={400}
              letterSpacing={0.9}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {trimmedHeading}
            </text>
            <line
              x1={cx - (isCompact ? 22 : 34)}
              y1={headingCenterY + computedHeadingSize * 0.56}
              x2={cx + (isCompact ? 22 : 34)}
              y2={headingCenterY + computedHeadingSize * 0.56}
              stroke={palette.flourishStroke}
              strokeWidth={0.65}
            />
          </g>
        ) : (
          <g>
            <text
              x={cx}
              y={headingCenterY + computedHeadingSize * 0.3}
              fill={palette.headingFill}
              fontFamily={SANS_FONT}
              fontSize={computedHeadingSize}
              fontWeight={400}
              letterSpacing={2.4}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {customHeadingText}
            </text>
          </g>
        )
      ) : null}

      {/* Centered Multi-Line Gratitude Message */}
      {messageLines.length > 0 ? (
        <g>
          {messageLines.map((line, idx) =>
            line ? (
              <text
                key={idx}
                x={cx}
                y={messageStartY + idx * bodyLineH}
                fill={palette.bodyFill}
                fontFamily={SERIF_FONT}
                fontSize={bodySize}
                fontWeight={400}
                letterSpacing={0.15}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {line}
              </text>
            ) : null
          )}
        </g>
      ) : null}

      {/* Centered Botanical Accent Motif */}
      {hasMotif ? (
        <BotanicalMotif
          motifId={motifId}
          cx={cx}
          cy={motifCenterY}
          scale={motifScale}
          palette={palette}
        />
      ) : null}

      {/* Closing & Signature */}
      {hasClosing ? (
        <text
          x={cx}
          y={closingY}
          fill={palette.closingFill}
          fontFamily={SERIF_FONT}
          fontSize={fittedClosingSize}
          fontWeight={400}
          letterSpacing={0.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {trimmedClosing}
        </text>
      ) : null}

      {hasSignature ? (
        <text
          x={cx}
          y={signatureY}
          fill={palette.signatureFill}
          fontFamily={SERIF_FONT}
          fontSize={fittedSignatureSize}
          fontWeight={400}
          letterSpacing={0.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {trimmedSignature}
        </text>
      ) : null}
    </g>
  );
}

function CardCutGuides({
  x,
  y,
  w,
  h,
  style,
  stroke,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  style: CutGuideStyle;
  stroke: string;
}) {
  if (style === 'none') {
    return null;
  }

  if (style === 'dashed') {
    return (
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        fill="none"
        stroke={stroke}
        strokeWidth={0.65}
        strokeDasharray="4 3.5"
      />
    );
  }

  // Crisp exterior corner trim marks (never touch card interior)
  const offset = 3.5;
  const len = 8.5;
  return (
    <g stroke={stroke} strokeWidth={0.65} strokeLinecap="butt" fill="none">
      {/* Top-left */}
      <line x1={x - offset - len} y1={y} x2={x - offset} y2={y} />
      <line x1={x} y1={y - offset - len} x2={x} y2={y - offset} />
      {/* Top-right */}
      <line x1={x + w + offset} y1={y} x2={x + w + offset + len} y2={y} />
      <line x1={x + w} y1={y - offset - len} x2={x + w} y2={y - offset} />
      {/* Bottom-left */}
      <line x1={x - offset - len} y1={y + h} x2={x - offset} y2={y + h} />
      <line x1={x} y1={y + h + offset} x2={x} y2={y + h + offset + len} />
      {/* Bottom-right */}
      <line x1={x + w + offset} y1={y + h} x2={x + w + offset + len} y2={y + h} />
      <line x1={x + w} y1={y + h + offset} x2={x + w} y2={y + h + offset + len} />
    </g>
  );
}

export interface ThankYouCardCanvasProps {
  layoutId: CardLayoutId;
  cutGuides: CutGuideStyle;
  heading: string;
  headingStyle: HeadingStyle;
  message: string;
  closing: string;
  signature: string;
  motifId: MotifId;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function ThankYouCardCanvas({
  layoutId,
  cutGuides,
  heading,
  headingStyle,
  message,
  closing,
  signature,
  motifId,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ThankYouCardCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const activeLayout =
    LAYOUT_OPTIONS.find((option) => option.id === layoutId) ?? LAYOUT_OPTIONS[0];

  // Conditional Footer Watermark Rule: Free tier + Free theme ONLY; never on Pro themes or Pro tier
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const centerX = widthPt / 2;
  const { slots, footerY } = computeCardSlots(paper, layoutId);
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const footerLeftLabel = `${paper.shortLabel} · ${activeLayout.shortLabel}`;
  const footerRightLabel = `${activeLayout.cardsPerSheet} Cards / Sheet`;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`Printable Thank You Cards — ${activeLayout.label} on ${paper.shortLabel}`}
      >
        {/* Full-bleed flat sheet background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Multi-up Printable Cards */}
        {slots.map((slot, index) => {
          const halfW = slot.w / 2;
          const foldX = slot.x + halfW;

          return (
            <g key={`${layoutId}-${index}`}>
              {/* Card stock surface */}
              <rect
                x={slot.x}
                y={slot.y}
                width={slot.w}
                height={slot.h}
                fill={palette.cardFill}
                stroke={palette.cardBorderStroke ?? 'none'}
                strokeWidth={palette.cardBorderStroke ? 0.6 : 0}
              />

              {slot.isFolded ? (
                <>
                  {/* Left half (Back panel): quiet minimal colophon motif */}
                  {palette.cardInnerInsetStroke ? (
                    <rect
                      x={slot.x + 10}
                      y={slot.y + 10}
                      width={halfW - 20}
                      height={slot.h - 20}
                      fill="none"
                      stroke={palette.cardInnerInsetStroke}
                      strokeWidth={0.55}
                    />
                  ) : null}

                  {motifId !== 'none' ? (
                    <BotanicalMotif
                      motifId={motifId}
                      cx={slot.x + halfW / 2}
                      cy={slot.y + slot.h * 0.52}
                      scale={0.58}
                      palette={palette}
                    />
                  ) : null}

                  {/* Center vertical dashed fold line */}
                  <line
                    x1={foldX}
                    y1={slot.y + 2}
                    x2={foldX}
                    y2={slot.y + slot.h - 2}
                    stroke={palette.foldStroke}
                    strokeWidth={0.7}
                    strokeDasharray="3.5 3.5"
                  />

                  {/* Quiet external FOLD micro-tick above top edge of card */}
                  <text
                    x={foldX}
                    y={slot.y - 4.5}
                    fill={palette.metaFill}
                    fontFamily={SANS_FONT}
                    fontSize={6}
                    letterSpacing={1.1}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    FOLD
                  </text>

                  {/* Right half (Front panel): complete Thank You card composition */}
                  <CardFaceContent
                    x={foldX}
                    y={slot.y}
                    w={halfW}
                    h={slot.h}
                    isCompact={true}
                    heading={heading}
                    headingStyle={headingStyle}
                    message={message}
                    closing={closing}
                    signature={signature}
                    motifId={motifId}
                    palette={palette}
                  />
                </>
              ) : (
                <CardFaceContent
                  x={slot.x}
                  y={slot.y}
                  w={slot.w}
                  h={slot.h}
                  isCompact={layoutId === 'flat-4up'}
                  heading={heading}
                  headingStyle={headingStyle}
                  message={message}
                  closing={closing}
                  signature={signature}
                  motifId={motifId}
                  palette={palette}
                />
              )}

              {/* Exterior crop marks or dashed cut outline */}
              <CardCutGuides
                x={slot.x}
                y={slot.y}
                w={slot.w}
                h={slot.h}
                style={cutGuides}
                stroke={palette.guideStroke}
              />
            </g>
          );
        })}

        {/* Sheet Footer Metadata & Conditional Free Watermark */}
        <text
          x={marginPt + 12}
          y={footerY}
          fill={palette.metaFill}
          fontFamily={MONO_FONT}
          fontSize={7.5}
          textAnchor="start"
          dominantBaseline="alphabetic"
        >
          {footerLeftLabel}
        </text>

        {showFreeWatermark ? (
          <text
            x={centerX}
            y={footerY}
            fill="#999999"
            fontFamily={SANS_FONT}
            fontSize={7.5}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}

        <text
          x={widthPt - marginPt - 12}
          y={footerY}
          fill={palette.metaFill}
          fontFamily={MONO_FONT}
          fontSize={7.5}
          textAnchor="end"
          dominantBaseline="alphabetic"
        >
          {footerRightLabel}
        </text>
      </svg>
    </div>
  );
}
