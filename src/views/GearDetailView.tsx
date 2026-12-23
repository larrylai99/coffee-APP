import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
} from 'lucide-react';
import {
  formatNTD,
  getGearById,
  type GearId,
} from '../data/catalog';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface GearDetailViewProps {
  gearId: GearId;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  onOpenRitual: () => void;
  onAddToBag: (gearId: GearId, variantKey: string, qty: number) => void;
}

export function GearDetailView({
  gearId,
  isFavorite,
  onToggleFavorite,
  onBack,
  onOpenRitual,
  onAddToBag,
}: GearDetailViewProps) {
  const item = getGearById(gearId);
  const [selectedVariantKey, setSelectedVariantKey] = useState<string>(
    item.variants[0].key,
  );
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    setSelectedVariantKey(item.variants[0].key);
    setQuantity(1);
  }, [item.id, item.variants]);

  const variant =
    item.variants.find((v) => v.key === selectedVariantKey) ?? item.variants[0];

  const dynamicSpecs = item.specs.map((spec) =>
    spec.label === '重量' ? { ...spec, value: variant.weight } : spec,
  );

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Desktop back & favorite toolbar */}
      <div className="hidden lg:flex items-center justify-between gap-4 border-b border-outline-variant pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>返回手沖器具選物</span>
        </button>

        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={onToggleFavorite}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-colors duration-150 ${
            isFavorite
              ? 'border-secondary text-secondary bg-surface-lowest'
              : 'border-outline-variant text-on-surface bg-surface-lowest hover:bg-surface-low'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={isFavorite ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          <span>{isFavorite ? '已收藏' : '收藏器物'}</span>
        </button>
      </div>

      {/* Main Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left: Product Hero Image */}
        <section aria-label="器具實景展示" className="lg:col-span-6">
          <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-lowest">
            <ImageWithFallback
              src={item.image}
              alt={`${item.displayName} 實拍`}
              className="w-full aspect-[4/3] object-cover block"
            />
          </div>
        </section>

        {/* Right: Title, Variant Selector, CTA */}
        <section
          aria-label="器具基本資訊與容量選擇"
          className="lg:col-span-6 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-secondary">
              {item.eyebrow}
            </span>
            <div className="flex items-baseline justify-between gap-4">
              <h1 className="font-headline text-[26px] lg:text-[34px] font-medium text-on-surface leading-tight">
                {item.name}
              </h1>
              <span className="font-mono-tabular text-lg lg:text-xl font-medium text-on-surface shrink-0">
                {formatNTD(variant.priceNtd)}
              </span>
            </div>
            <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Variant Selector */}
          <div className="flex flex-col gap-2.5">
            <span className="text-xs font-semibold text-on-surface-variant">
              規格選擇
            </span>
            <div
              role="group"
              aria-label="選擇器具規格"
              className="flex flex-wrap items-center gap-2.5"
            >
              {item.variants.map((v) => {
                const active = v.key === variant.key;
                return (
                  <button
                    key={v.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedVariantKey(v.key)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low'
                    }`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Purchase Action Bar */}
          <div className="flex items-center gap-3 pt-1">
            <div
              role="group"
              aria-label="購買數量"
              className="inline-flex items-center rounded-full bg-surface-lowest border border-outline-variant p-1 shrink-0"
            >
              <button
                type="button"
                aria-label="減少數量"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface hover:bg-surface-low transition-colors"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-8 text-center font-mono-tabular text-base font-medium text-on-surface">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="增加數量"
                onClick={() => setQuantity((q) => Math.min(9, q + 1))}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface hover:bg-surface-low transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onAddToBag(item.id, variant.key, quantity)}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ShoppingCart className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>
                加入購物袋 · {formatNTD(variant.priceNtd * quantity)}
              </span>
            </button>
          </div>

          {/* 4-Cell Specification Grid */}
          <section aria-label="技術規格表" className="flex flex-col gap-3 pt-2">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-headline text-xl font-medium text-on-surface">
                技術規格
              </h2>
              <span className="font-mono-tabular text-[11px] font-medium text-secondary tracking-wider">
                SPEC SHEET
              </span>
            </div>
            <div className="grid grid-cols-2 rounded-lg bg-surface-lowest border border-outline-variant overflow-hidden">
              {dynamicSpecs.map((spec, idx) => (
                <div
                  key={spec.label}
                  className={`p-4 flex flex-col gap-1 ${
                    idx < 2 ? 'border-b border-outline-variant' : ''
                  } ${idx % 2 === 0 ? 'border-r border-outline-variant' : ''}`}
                >
                  <span className="text-[11px] font-semibold text-on-surface-variant">
                    {spec.label}
                  </span>
                  <span
                    className={`text-sm text-on-surface ${
                      spec.label === '重量' ? 'font-mono-tabular font-medium' : ''
                    }`}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </section>
      </div>

      {/* Craftsmanship & Paired Ritual Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <article className="rounded-lg bg-surface-lowest border border-outline-variant p-5 flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-base font-semibold text-on-surface">
              {item.craftTitle}
            </h2>
            <span className="font-mono-tabular text-xs font-medium text-secondary shrink-0">
              {item.craftBadge}
            </span>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {item.craftNote}
          </p>
        </article>

        <button
          type="button"
          onClick={onOpenRitual}
          className="text-left rounded-lg bg-surface-lowest border border-outline-variant p-5 flex flex-col justify-between gap-2.5 hover:border-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <div className="flex items-center justify-between gap-4 w-full">
            <span className="text-[11px] font-semibold text-secondary">
              推薦搭配儀式
            </span>
            <ArrowRight className="w-4 h-4 text-on-surface-variant" aria-hidden="true" />
          </div>
          <div className="flex items-baseline justify-between gap-4 w-full">
            <h2 className="text-base font-semibold text-on-surface">
              {item.pairedTitle}
            </h2>
            <span className="font-mono-tabular text-xs font-medium text-primary shrink-0">
              {item.pairedRatio}
            </span>
          </div>
          <p className="text-xs lg:text-sm text-on-surface-variant">
            {item.pairedDesc}
          </p>
        </button>
      </div>
    </div>
  );
}
