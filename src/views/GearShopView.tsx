import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import {
  GEAR,
  formatNTD,
  type GearCategory,
  type GearId,
} from '../data/catalog';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface GearShopViewProps {
  onSelectGear: (id: GearId) => void;
  onQuickAdd: (id: GearId, variantKey: string) => void;
}

const FILTER_OPTIONS: { id: GearCategory; label: string }[] = [
  { id: 'all', label: '全部器具' },
  { id: 'pour', label: '壺具與濾杯' },
  { id: 'precision', label: '磨豆與計量' },
];

export function GearShopView({ onSelectGear, onQuickAdd }: GearShopViewProps) {
  const [filter, setFilter] = useState<GearCategory>('all');

  const kettle = GEAR[0];
  const visibleGear =
    filter === 'all' ? GEAR : GEAR.filter((item) => item.category === filter);

  return (
    <div className="flex flex-col gap-6 lg:gap-10">
      {/* Editorial Intro & Category Filters */}
      <section aria-label="器具分類篩選" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="font-headline text-[26px] lg:text-[36px] font-medium text-on-surface leading-tight">
            職人手工沖煮器物
          </h1>
          <span className="font-mono-tabular text-xs font-medium text-secondary shrink-0">
            ATELIER
          </span>
        </div>
        <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed max-w-2xl">
          以霧面黑與古銅質感打造日常儀式感，每件器物皆可搭配專屬手沖配方。
        </p>

        <div
          role="group"
          aria-label="依器具類別篩選"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(opt.id)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Instrument Card */}
      <section aria-label="本季主推手沖器具">
        <article className="rounded-lg bg-surface-lowest border border-outline-variant p-4 lg:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          <div className="flex items-center gap-4 lg:gap-6 min-w-0">
            <button
              type="button"
              onClick={() => onSelectGear(kettle.id)}
              className="w-24 h-24 lg:w-36 lg:h-28 rounded overflow-hidden bg-surface-low shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ImageWithFallback
                src={kettle.image}
                alt={kettle.displayName}
                className="w-full h-full object-cover block"
              />
            </button>
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-secondary">
                Reserve 限量選物
              </span>
              <button
                type="button"
                onClick={() => onSelectGear(kettle.id)}
                className="text-left"
              >
                <h2 className="font-headline text-xl lg:text-2xl font-medium text-on-surface truncate hover:text-primary transition-colors">
                  {kettle.displayName}
                </h2>
              </button>
              <p className="text-xs lg:text-sm text-on-surface-variant">
                {kettle.shortDesc}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-outline-variant shrink-0">
            <span className="font-mono-tabular text-base lg:text-lg font-medium text-on-surface">
              {formatNTD(kettle.variants[0].priceNtd)}
            </span>
            <button
              type="button"
              onClick={() => onQuickAdd(kettle.id, kettle.variants[0].key)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              <span>加入購物袋</span>
            </button>
          </div>
        </article>
      </section>

      {/* Curated Gear Grid */}
      <section aria-label="手沖器物一覽" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant pb-2">
          <h2 className="font-headline text-xl font-medium text-on-surface">
            全系列選物
          </h2>
          <span className="font-mono-tabular text-xs text-on-surface-variant">
            共 {visibleGear.length} 件器物
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 items-stretch gap-3 lg:gap-5">
          {visibleGear.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectGear(item.id)}
              className="h-full text-left rounded-lg bg-surface-lowest border border-outline-variant p-2.5 lg:p-3 flex flex-col gap-3 hover:border-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="w-full aspect-square rounded overflow-hidden bg-surface-low">
                <ImageWithFallback
                  src={item.image}
                  alt={item.displayName}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="flex flex-col gap-0.5 px-1 pb-1">
                <span className="text-[11px] font-semibold text-secondary">
                  {item.shortCategory}
                </span>
                <h3 className="text-[15px] font-semibold text-on-surface truncate">
                  {item.name}
                </h3>
                <span className="font-mono-tabular text-xs font-medium text-on-surface-variant">
                  {formatNTD(item.variants[0].priceNtd)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
