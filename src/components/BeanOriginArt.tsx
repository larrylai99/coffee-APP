import type { BeanId } from '../data/catalog';

interface BeanOriginArtProps {
  beanId: BeanId;
  variant: 'banner' | 'thumb';
  className?: string;
}

const ORIGIN_PALETTES: Record<
  BeanId,
  {
    bg: string;
    contour: string;
    accent: string;
    text: string;
    subtext: string;
    code: string;
    elevation: string;
    region: string;
  }
> = {
  yirgacheffe: {
    bg: '#00402A',
    contour: '#85CFA9',
    accent: '#FEAE82',
    text: '#FFFFFF',
    subtext: '#CBEAD9',
    code: 'ET-01',
    elevation: '2,050m',
    region: 'YIRGACHEFFE',
  },
  geisha: {
    bg: '#8C4F2A',
    contour: '#FEAE82',
    accent: '#F7FAF5',
    text: '#FFFFFF',
    subtext: '#FDE4D3',
    code: 'PA-02',
    elevation: '1,750m',
    region: 'BOQUETE',
  },
  sumatra: {
    bg: '#3B231E',
    contour: '#C48A6A',
    accent: '#E0E3DF',
    text: '#FFFFFF',
    subtext: '#E6D6CF',
    code: 'ID-03',
    elevation: '1,400m',
    region: 'ACEH',
  },
};

export function BeanOriginArt({ beanId, variant, className = '' }: BeanOriginArtProps) {
  const palette = ORIGIN_PALETTES[beanId];

  if (variant === 'thumb') {
    return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden rounded flex flex-col items-center justify-center shrink-0 select-none ${className}`}
        style={{ backgroundColor: palette.bg }}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-25"
          viewBox="0 0 80 80"
          fill="none"
        >
          <path
            d="M-10 56 C10 38, 28 62, 52 34 C66 18, 76 28, 90 12"
            stroke={palette.contour}
            strokeWidth="1.2"
          />
          <path
            d="M-10 42 C14 22, 32 48, 56 20 C70 6, 78 14, 90 2"
            stroke={palette.contour}
            strokeWidth="1"
          />
          <path
            d="M-10 68 C16 54, 34 74, 58 48 C72 34, 80 42, 92 26"
            stroke={palette.contour}
            strokeWidth="1"
          />
          <circle cx="56" cy="24" r="3" fill={palette.accent} />
        </svg>
        <span
          className="relative font-mono-tabular text-[11px] font-medium tracking-wider"
          style={{ color: palette.text }}
        >
          {palette.code}
        </span>
        <span
          className="relative font-mono-tabular text-[10px] mt-0.5"
          style={{ color: palette.subtext }}
        >
          {palette.elevation}
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded select-none flex flex-col justify-between p-5 ${className}`}
      style={{ backgroundColor: palette.bg }}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 420 180"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-20 150 C60 80, 140 165, 225 90 C300 22, 360 110, 440 40"
          stroke={palette.contour}
          strokeWidth="1.4"
        />
        <path
          d="M-20 125 C55 60, 150 140, 235 65 C315 -5, 365 88, 440 18"
          stroke={palette.contour}
          strokeWidth="1.1"
        />
        <path
          d="M-20 172 C75 110, 165 180, 250 118 C320 68, 375 135, 445 78"
          stroke={palette.contour}
          strokeWidth="1.1"
        />
        <path
          d="M-10 95 C75 30, 160 105, 245 36 C310 -15, 370 56, 445 -6"
          stroke={palette.contour}
          strokeWidth="0.9"
          strokeDasharray="4 6"
        />
        <circle cx="295" cy="54" r="5" fill={palette.accent} />
        <circle cx="295" cy="54" r="14" stroke={palette.accent} strokeWidth="1" opacity="0.5" />
      </svg>

      <div className="relative flex items-center justify-between gap-3">
        <span
          className="text-[11px] font-semibold tracking-widest uppercase"
          style={{ color: palette.subtext }}
        >
          典藏首選 · 日曬處理
        </span>
        <span
          className="font-mono-tabular text-xs"
          style={{ color: palette.subtext }}
        >
          6.16° N · 38.20° E
        </span>
      </div>

      <div className="relative flex items-end justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <span
            className="font-headline text-2xl font-medium tracking-tight"
            style={{ color: palette.text }}
          >
            {palette.region}
          </span>
          <span
            className="text-xs"
            style={{ color: palette.subtext }}
          >
            單一莊園冬季微批次 · 淺中焙
          </span>
        </div>
        <span
          className="font-mono-tabular text-lg font-medium"
          style={{ color: palette.accent }}
        >
          {palette.elevation}
        </span>
      </div>
    </div>
  );
}
