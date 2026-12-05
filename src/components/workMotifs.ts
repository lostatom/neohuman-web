import type { WorkItem } from '../data/siteConfig';

export function renderWorkMotifSvg(motif: WorkItem['motif']): string {
  switch (motif) {
    case 'dhamma':
      return `
        <svg class="work-motif-svg" viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="120" cy="75" r="52" stroke="rgba(255,250,240,0.28)" stroke-width="1"/>
          <path d="M72 98 C92 92, 108 94, 120 102 C132 94, 148 92, 168 98 L168 54 C148 48, 132 50, 120 58 C108 50, 92 48, 72 54 Z" stroke="rgba(255,250,240,0.82)" stroke-width="1.4" fill="rgba(255,250,240,0.06)"/>
          <line x1="120" y1="58" x2="120" y2="102" stroke="rgba(255,250,240,0.65)" stroke-width="1.2"/>
          <path d="M120 30 C125 40, 125 46, 120 52 C115 46, 115 40, 120 30 Z" stroke="rgba(235,216,184,0.85)" stroke-width="1.2"/>
          <line x1="84" y1="68" x2="110" y2="68" stroke="rgba(255,250,240,0.45)" stroke-width="1"/>
          <line x1="84" y1="78" x2="108" y2="78" stroke="rgba(255,250,240,0.45)" stroke-width="1"/>
          <line x1="130" y1="68" x2="156" y2="68" stroke="rgba(255,250,240,0.45)" stroke-width="1"/>
          <line x1="132" y1="78" x2="156" y2="78" stroke="rgba(255,250,240,0.45)" stroke-width="1"/>
        </svg>`;
    case 'window':
      return `
        <svg class="work-motif-svg" viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M78 122 L78 58 A42 42 0 0 1 162 58 L162 122 Z" stroke="rgba(255,255,255,0.85)" stroke-width="1.5" fill="rgba(255,255,255,0.08)"/>
          <line x1="120" y1="18" x2="120" y2="122" stroke="rgba(255,255,255,0.52)" stroke-width="1.1"/>
          <line x1="78" y1="76" x2="162" y2="76" stroke="rgba(255,255,255,0.52)" stroke-width="1.1"/>
          <circle cx="140" cy="48" r="9" fill="rgba(255,244,214,0.78)"/>
          <path d="M84 102 Q104 92 124 100 T156 96" stroke="rgba(255,255,255,0.55)" stroke-width="1.1"/>
        </svg>`;
    case 'wheel':
      return `
        <svg class="work-motif-svg" viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="120" cy="75" r="46" stroke="rgba(255,243,224,0.85)" stroke-width="1.6"/>
          <circle cx="120" cy="75" r="36" stroke="rgba(255,243,224,0.38)" stroke-width="1"/>
          <circle cx="120" cy="75" r="10" stroke="rgba(255,243,224,0.85)" stroke-width="1.4"/>
          <line x1="120" y1="29" x2="120" y2="121" stroke="rgba(255,243,224,0.65)" stroke-width="1.2"/>
          <line x1="74" y1="75" x2="166" y2="75" stroke="rgba(255,243,224,0.65)" stroke-width="1.2"/>
          <line x1="87.5" y1="42.5" x2="152.5" y2="107.5" stroke="rgba(255,243,224,0.65)" stroke-width="1.2"/>
          <line x1="152.5" y1="42.5" x2="87.5" y2="107.5" stroke="rgba(255,243,224,0.65)" stroke-width="1.2"/>
        </svg>`;
    case 'cyber':
      return `
        <svg class="work-motif-svg" viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="120" cy="68" r="42" stroke="rgba(134,254,218,0.68)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <polygon points="120,34 150,51 150,85 120,102 90,85 90,51" stroke="rgba(134,254,218,0.88)" stroke-width="1.4" fill="rgba(134,254,218,0.07)"/>
          <circle cx="120" cy="68" r="14" stroke="rgba(254,118,188,0.78)" stroke-width="1.2"/>
          <line x1="48" y1="122" x2="192" y2="122" stroke="rgba(255,255,255,0.34)" stroke-width="1"/>
          <rect x="64" y="102" width="12" height="20" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
          <rect x="164" y="96" width="14" height="26" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
        </svg>`;
    case 'canon':
    default:
      return `
        <svg class="work-motif-svg" viewBox="0 0 240 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="64" y="38" width="112" height="74" rx="4" stroke="rgba(255,248,236,0.8)" stroke-width="1.4" fill="rgba(255,248,236,0.06)"/>
          <rect x="72" y="45" width="96" height="60" rx="2" stroke="rgba(255,248,236,0.32)" stroke-width="1"/>
          <line x1="88" y1="62" x2="152" y2="62" stroke="rgba(255,248,236,0.68)" stroke-width="1.2"/>
          <line x1="88" y1="75" x2="152" y2="75" stroke="rgba(255,248,236,0.5)" stroke-width="1.1"/>
          <line x1="88" y1="88" x2="136" y2="88" stroke="rgba(255,248,236,0.5)" stroke-width="1.1"/>
        </svg>`;
  }
}
