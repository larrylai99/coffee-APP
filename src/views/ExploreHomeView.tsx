import { useState } from 'react';
import { ArrowRight, Check, Coffee, MapPin, Timer } from 'lucide-react';
import {
  GEAR,
  IMAGES,
  STORES,
  formatNTD,
  type GearId,
  type Reservation,
  type RouteView,
} from '../data/catalog';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ModalSheet } from '../components/ModalSheet';

interface ExploreHomeViewProps {
  onNavigate: (view: RouteView) => void;
  onSelectGear: (id: GearId) => void;
  activeReservation: Reservation | null;
  onConfirmReservation: (reservation: Reservation) => void;
}

export function ExploreHomeView({
  onNavigate,
  onSelectGear,
  activeReservation,
  onConfirmReservation,
}: ExploreHomeViewProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedStoreId, setSelectedStoreId] = useState<string>(() =>
    activeReservation && STORES.some((s) => s.id === activeReservation.storeId)
      ? activeReservation.storeId
      : STORES[0].id,
  );
  const [temperature, setTemperature] = useState<'hot' | 'iced'>(
    () => activeReservation?.temperature ?? 'hot',
  );

  const activeStore = STORES.find((s) => s.id === selectedStoreId) ?? STORES[0];
  const featuredGear = GEAR.slice(0, 2);

  const handleConfirm = () => {
    const code = `RB${String(Math.floor(1000 + Math.random() * 9000))}`;
    onConfirmReservation({
      storeId: activeStore.id,
      storeName: activeStore.name,
      beanName: '衣索比亞 耶加雪菲 典藏手沖',
      temperature,
      priceNtd: 220,
      waitMinutes: activeStore.waitMinutes,
      code,
    });
    setSheetOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-12">
      {/* Hero Split: Editorial Greeting + Featured Reserve Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        <section
          aria-label="晨間問候與門市狀態"
          className="lg:col-span-5 flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col gap-3 lg:gap-4">
            <span className="text-xs font-semibold tracking-wider text-secondary">
              Winter Reserve · 2026
            </span>
            <h1 className="font-headline text-[28px] lg:text-[42px] font-medium text-on-surface leading-[1.2] text-balance">
              開啟今日手沖儀式
            </h1>
            <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed max-w-md">
              無論在典藏吧台預約現沖，或在家以手工器具細細萃取，每一杯都值得專注對待。
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-lowest border border-outline-variant text-on-surface text-sm font-semibold hover:bg-surface-low hover:border-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {activeStore.name} · {activeStore.waitMinutes} 分鐘取餐
                </span>
              </button>
            </div>
          </div>

          {activeReservation && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-lg bg-surface-low border border-primary/40 p-4 flex items-start gap-3"
            >
              <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-0.5 text-sm min-w-0">
                <span className="font-semibold text-primary">
                  已預約吧台現沖 · #{activeReservation.code}
                </span>
                <span className="text-on-surface-variant text-xs">
                  {activeReservation.storeName} ·{' '}
                  {activeReservation.temperature === 'hot' ? '熱手沖' : '冰手沖'} · 預計{' '}
                  {activeReservation.waitMinutes} 分鐘後取餐
                </span>
              </div>
            </div>
          )}

          {/* Quick Ritual & Bean Journal Entry Cards */}
          <div className="grid grid-cols-2 items-stretch gap-3 lg:gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('ritual')}
              className="h-full text-left rounded-lg bg-surface-lowest border border-outline-variant p-4 flex flex-col justify-between gap-4 hover:border-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="flex items-center justify-between w-full">
                <Timer className="w-5 h-5 text-primary" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono-tabular text-xs font-medium text-secondary">
                  02:30
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold text-on-surface">
                  手沖計時引導
                </span>
                <span className="text-xs text-on-surface-variant">
                  V60 · 18g / 288ml
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('beans')}
              className="h-full text-left rounded-lg bg-surface-lowest border border-outline-variant p-4 flex flex-col justify-between gap-4 hover:border-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="flex items-center justify-between w-full">
                <Coffee className="w-5 h-5 text-secondary" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-mono-tabular text-xs font-medium text-on-surface-variant">
                  3 款豆單
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold text-on-surface">
                  單品豆風味誌
                </span>
                <span className="text-xs text-on-surface-variant">
                  探索冬季微批次
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Hero Reserve Spotlight Card */}
        <section aria-label="本季典藏手沖推薦" className="lg:col-span-7 flex">
          <article className="w-full rounded-lg bg-surface-lowest border border-outline-variant p-4 lg:p-5 flex flex-col justify-between gap-4">
            <div className="relative rounded overflow-hidden bg-surface-low">
              <ImageWithFallback
                src={IMAGES.reserveBarHero}
                alt="現代典藏咖啡吧台上的手沖壺與玻璃分享壺"
                className="w-full h-48 sm:h-56 lg:h-72 object-cover block"
                fallbackLabel="典藏吧台現沖"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
              />
              <span className="absolute bottom-3 left-4 text-[11px] font-semibold tracking-widest text-white">
                WINTER RESERVE · 單一莊園日曬
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <h2 className="font-headline text-xl lg:text-2xl font-medium text-on-surface">
                衣索比亞 耶加雪菲 典藏手沖
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                白桃與佛手柑交織的清透花果香，提供門市現沖預訂或居家 V60 配方。
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-outline-variant">
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                預約門市手沖
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ritual')}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-surface-lowest border border-outline-variant text-on-surface text-sm font-semibold hover:bg-surface-low hover:border-primary transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                開始居家手沖
              </button>
            </div>
          </article>
        </section>
      </div>

      {/* Curated Manual Gear Section */}
      <section aria-label="精選手沖器具" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant pb-3">
          <h2 className="font-headline text-xl lg:text-2xl font-medium text-on-surface">
            職人手沖選物
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('gear')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
          >
            <span>全部器具</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 items-stretch gap-3 lg:gap-5">
          {featuredGear.map((item) => (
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
                <span className="text-[11px] font-medium text-secondary">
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

          {/* Show the remaining 2 gear items cleanly on desktop to fill a balanced 4-column row */}
          {GEAR.slice(2).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectGear(item.id)}
              className="hidden lg:flex h-full text-left rounded-lg bg-surface-lowest border border-outline-variant p-3 flex-col gap-3 hover:border-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="w-full aspect-square rounded overflow-hidden bg-surface-low">
                <ImageWithFallback
                  src={item.image}
                  alt={item.displayName}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="flex flex-col gap-0.5 px-1 pb-1">
                <span className="text-[11px] font-medium text-secondary">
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

      {/* Store Pickup Reservation Modal Sheet */}
      <ModalSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        eyebrow={activeStore.name}
        title="預約吧台現沖"
        closeLabel="關閉預約視窗"
      >
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-on-surface">選擇典藏門市</span>
          <div className="flex flex-col gap-2">
            {STORES.map((store) => {
              const selected = store.id === selectedStoreId;
              return (
                <button
                  key={store.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedStoreId(store.id)}
                  className={`text-left rounded-lg border p-3 flex items-center justify-between gap-3 transition-colors duration-150 ${
                    selected
                      ? 'border-primary bg-surface-low'
                      : 'border-outline-variant bg-surface-lowest hover:bg-surface-low'
                  }`}
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-sm font-semibold text-on-surface truncate">
                      {store.name}
                    </span>
                    <span className="text-xs text-on-surface-variant truncate">
                      {store.address}
                    </span>
                  </div>
                  <span className="font-mono-tabular text-xs text-secondary shrink-0">
                    {store.waitMinutes} 分鐘
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-on-surface">選擇飲用溫度與杯型</span>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              aria-pressed={temperature === 'hot'}
              onClick={() => setTemperature('hot')}
              className={`py-2.5 px-4 rounded-full text-sm font-semibold transition-colors duration-150 ${
                temperature === 'hot'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low'
              }`}
            >
              熱手沖 · 360ml
            </button>
            <button
              type="button"
              aria-pressed={temperature === 'iced'}
              onClick={() => setTemperature('iced')}
              className={`py-2.5 px-4 rounded-full text-sm font-semibold transition-colors duration-150 ${
                temperature === 'iced'
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low'
              }`}
            >
              冰手沖 · 360ml
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
          <span className="text-sm text-on-surface-variant">
            耶加雪菲單品手沖（{temperature === 'hot' ? '熱' : '冰'}）
          </span>
          <span className="font-mono-tabular text-base font-medium text-on-surface">
            NT$ 220
          </span>
        </div>

        <button
          type="button"
          onClick={handleConfirm}
          className="w-full py-3 px-6 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          確認預約 · {activeStore.waitMinutes} 分鐘後取餐
        </button>
      </ModalSheet>
    </div>
  );
}
