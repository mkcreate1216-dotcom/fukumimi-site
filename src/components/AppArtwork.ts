import type { ArtworkKind } from '../data/apps';

export function createArtworkSvg(
  kind: ArtworkKind,
  theme: 'paper' | 'noir',
  label?: string,
): string {
  const isPaper = theme === 'paper';
  const bg = isPaper ? '#eae7df' : '#0b0b0c';
  const stroke = isPaper ? '#111111' : '#f3f3ef';
  const faint = isPaper ? 'rgba(17,17,17,0.14)' : 'rgba(255,255,255,0.14)';
  const accent = isPaper ? '#e63917' : '#ffffff';

  if (kind === 'tabirome') {
    return `
      <svg viewBox="0 0 520 390" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="たびろーむ ルートイメージ">
        <rect width="520" height="390" fill="${bg}"/>
        <g fill="none" stroke="${faint}" stroke-width="1">
          <path d="M-20 325 C 100 265, 175 340, 295 270 S 450 185, 550 230"/>
          <path d="M-20 275 C 95 215, 185 295, 310 220 S 455 130, 550 175"/>
          <path d="M-20 220 C 85 155, 200 245, 325 165 S 460 80, 550 120"/>
          <path d="M-20 160 C 105 95, 215 185, 345 105 S 465 30, 550 65"/>
          <line x1="96" y1="0" x2="96" y2="390"/>
          <line x1="424" y1="0" x2="424" y2="390"/>
          <line x1="0" y1="195" x2="520" y2="195"/>
        </g>
        <path d="M 96 270 C 170 270, 185 165, 265 165 C 340 165, 355 115, 424 115"
              fill="none" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.65"/>
        <path d="M 96 270 C 170 270, 185 165, 265 165"
              fill="none" stroke="${accent}" stroke-width="2.2"/>
        <circle cx="96" cy="270" r="4.5" fill="${bg}" stroke="${accent}" stroke-width="2"/>
        <circle cx="265" cy="165" r="5.5" fill="${accent}"/>
        <circle cx="265" cy="165" r="15" fill="none" stroke="${accent}" stroke-width="1" opacity="0.4"/>
        <circle cx="424" cy="115" r="4.5" fill="${bg}" stroke="${stroke}" stroke-width="1.6"/>
        <g font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" fill="${stroke}">
          <text x="110" y="286" opacity="0.65">DEPARTURE</text>
          <text x="284" y="169" fill="${accent}">DETOUR</text>
          <text x="372" y="102" opacity="0.65">STAY</text>
        </g>
      </svg>
    `;
  }

  if (kind === 'zankago') {
    const ticks = Array.from({ length: 27 }, (_, i) => {
      const x = 50 + i * 16;
      const h = i % 4 === 0 ? 24 : 10;
      return `<line x1="${x}" y1="${226 - h}" x2="${x}" y2="226"/>`;
    }).join('');
    return `
      <svg viewBox="0 0 520 390" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="残カゴ 残高ゲージイメージ">
        <rect width="520" height="390" fill="${bg}"/>
        <g stroke="${faint}" stroke-width="1">${ticks}</g>
        <line x1="50" y1="234" x2="466" y2="234" stroke="${faint}" stroke-width="1.5"/>
        <line x1="50" y1="234" x2="322" y2="234" stroke="${accent}" stroke-width="2.5"/>
        <rect x="320" y="222" width="3" height="24" fill="${accent}"/>
        <g font-family="ui-monospace, SFMono-Regular, Menlo, monospace" fill="${stroke}">
          <text x="50" y="152" font-family="Georgia, serif" font-size="56" font-weight="400" letter-spacing="-2">¥3,420</text>
          <text x="240" y="152" font-size="11" opacity="0.42">REMAINING</text>
          <text x="50" y="296" font-size="10" opacity="0.5" letter-spacing="1.5">BALANCE INSTRUMENT</text>
          <text x="466" y="296" font-size="10" text-anchor="end" fill="${accent}">65.8%</text>
        </g>
      </svg>
    `;
  }

  // Generic architectural plate for any newly added app without a custom screenshot
  const safeLabel = (label || 'FUKUMIMI APP').replace(/[<>&"']/g, '').toUpperCase();
  return `
    <svg viewBox="0 0 520 390" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${safeLabel}">
      <rect width="520" height="390" fill="${bg}"/>
      <g fill="none" stroke="${faint}" stroke-width="1">
        <rect x="44" y="54" width="432" height="282"/>
        <line x1="260" y1="54" x2="260" y2="336"/>
        <line x1="44" y1="195" x2="476" y2="195"/>
        <circle cx="260" cy="195" r="76"/>
      </g>
      <circle cx="260" cy="195" r="5" fill="${accent}"/>
      <g font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10" fill="${stroke}">
        <text x="60" y="316" opacity="0.6" letter-spacing="2">${safeLabel}</text>
      </g>
    </svg>
  `;
}
