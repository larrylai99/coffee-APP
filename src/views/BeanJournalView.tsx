import { useState } from 'react';
import { Timer } from 'lucide-react';
import {
  BEANS,
  formatNTD,
  type BeanCategory,
  type BeanId,
  type BeanProfile,
} from '../data/catalog';
import { BeanOriginArt } from '../components/BeanOriginArt';
import { ModalSheet } from '../components/ModalSheet';

interface BeanJournalViewProps {
  onApplyBeanRecipe: (beanId: BeanId) => void;
  externalGuideOpen: boolean;
  onCloseExternalGuide: () => void;
}

const FILTER_OPTIONS: { id: BeanCategory; label: string }[] = [
  { id: 'all', label: '全部產區' },
  { id: 'floral', label: '花果香調' },
  { id: 'dark', label: '深焙醇厚' },
];

export function BeanJournalView({
  onApplyBeanRecipe,
  externalGuideOpen,
  onCloseExternalGuide,
}: BeanJournalViewProps) {
  const [filter, setFilter] = useState<BeanCategory>('all');
  const [selectedBean, setSelectedBean] = useState<BeanProfile | null>(null);

  const filteredBeans =
    filter === 'all' ? BEANS : BEANS.filter((b) => b.category === filter);
  const featuredBean = filteredBeans.find((b) => b.featured);
  const secondaryBeans = filteredBeans.filter((b) => b !== featuredBean);

  const activeSheetBean =
    selectedBean ?? (externalGuideOpen ? BEANS[0] : null);

  const handleCloseSheet = () => {
    setSelectedBean(null);
    onCloseExternalGuide();
  };

  return (
    <div className="flex flex-col gap-6 lg:gap-10">
      {/* Editorial Intro & Flavor Filter Controls */}
      <section aria-label="風味分類篩選" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="font-headline text-[26px] lg:text-[36px] font-medium text-on-surface leading-tight">
            本季產區微批次
          </h1>
          <span className="font-mono-tabular text-xs font-medium text-secondary shrink-0">
            2026 WINTER
          </span>
        </div>
        <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed max-w-2xl">
          嚴選單一莊園小批次生豆，記錄每款豆子的海拔、處理法與手沖風味曲線。
        </p>

        <div
          role="group"
          aria-label="依風味調性篩選"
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Featured Seasonal Reserve Card */}
        {featuredBean && (
          <section
            aria-label="本月典藏推薦"
            className="lg:col-span-7"
          >
            <article className="rounded-lg bg-surface-lowest border border-outline-variant p-4 lg:p-6 flex flex-col gap-5">
              <BeanOriginArt
                beanId={featuredBean.id}
                variant="banner"
                className="w-full h-40 lg:h-52"
              />

              <header className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-xl lg:text-2xl font-medium text-on-surface">
                    {featuredBean.name}
                  </h2>
                  <p className="text-xs lg:text-sm text-on-surface-variant">
                    {featuredBean.notes}
                  </p>
                </div>
                <span className="font-mono-tabular text-xs font-medium text-secondary shrink-0 pt-1">
                  {featuredBean.altitude}
                </span>
              </header>

              {/* 3-Attribute Tasting Profile Bars */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-outline-variant">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-on-surface-variant">酸質</span>
                    <span className="font-mono-tabular text-on-surface">
                      {featuredBean.acidity}/5
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-high overflow-hidden">
                    <div
                      className="h-full bg-secondary rounded-full"
                      style={{ width: `${(featuredBean.acidity / 5) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-on-surface-variant">甜感</span>
                    <span className="font-mono-tabular text-on-surface">
                      {featuredBean.sweetness}/5
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-high overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(featuredBean.sweetness / 5) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-on-surface-variant">醇厚</span>
                    <span className="font-mono-tabular text-on-surface">
                      {featuredBean.body}/5
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-high overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${(featuredBean.body / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-4 pt-4 border-t border-outline-variant">
                <div className="flex flex-col">
                  <span className="font-mono-tabular text-base font-medium text-on-surface">
                    {formatNTD(featuredBean.priceNtd)}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {featuredBean.weightLabel} · {featuredBean.roast}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBean(featuredBean)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Timer className="w-4 h-4" aria-hidden="true" />
                  <span>查看手沖配方</span>
                </button>
              </footer>
            </article>
          </section>
        )}

        {/* Curated Single-Origin Collection */}
        <section
          aria-label="單品豆風味選錄"
          className={`${featuredBean ? 'lg:col-span-5' : 'lg:col-span-12'} flex flex-col gap-3`}
        >
          <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant pb-2">
            <h2 className="font-headline text-xl font-medium text-on-surface">
              產區風味檔案
            </h2>
            <span className="font-mono-tabular text-xs text-on-surface-variant">
              共 {filteredBeans.length} 款單品
            </span>
          </div>

          <div
            className={`grid gap-3 ${
              !featuredBean ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {secondaryBeans.map((bean) => (
              <button
                key={bean.id}
                type="button"
                onClick={() => setSelectedBean(bean)}
                className="w-full text-left rounded-lg bg-surface-lowest border border-outline-variant p-4 flex items-center gap-4 hover:border-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <BeanOriginArt
                  beanId={bean.id}
                  variant="thumb"
                  className="w-16 h-16 lg:w-20 lg:h-20"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-on-surface truncate">
                      {bean.name}
                    </h3>
                    <span className="font-mono-tabular text-xs font-medium text-secondary shrink-0">
                      {bean.roast}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant truncate">
                    {bean.notes}
                  </p>
                  <div className="flex items-center justify-between pt-1.5 text-xs">
                    <span className="font-mono-tabular text-on-surface">
                      {formatNTD(bean.priceNtd)} · {bean.weightLabel}
                    </span>
                    <span className="font-medium text-primary">
                      {bean.process} · {bean.altitude}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {!featuredBean && secondaryBeans.length === 0 && (
            <div className="rounded-lg bg-surface-low border border-outline-variant p-8 text-center text-sm text-on-surface-variant">
              此風味分類目前無符合的單品豆。
            </div>
          )}
        </section>
      </div>

      {/* Tasting Note & Recommended Recipe Modal Sheet */}
      <ModalSheet
        open={Boolean(activeSheetBean)}
        onClose={handleCloseSheet}
        eyebrow={activeSheetBean?.originMeta}
        title={activeSheetBean?.name ?? ''}
        closeLabel="關閉風味詳情"
      >
        {activeSheetBean && (
          <>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {activeSheetBean.description}
            </p>

            <div className="grid grid-cols-3 gap-3 rounded-lg bg-surface-low border border-outline-variant p-4">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  建議粉水比
                </span>
                <span className="font-mono-tabular text-base font-medium text-on-surface">
                  1:{activeSheetBean.ratio}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  建議水溫
                </span>
                <span className="font-mono-tabular text-base font-medium text-secondary">
                  {activeSheetBean.tempCelsius}°C
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  總萃取時間
                </span>
                <span className="font-mono-tabular text-base font-medium text-on-surface">
                  {activeSheetBean.timeLabel}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1 text-xs text-on-surface-variant">
              <span className="font-semibold text-on-surface">風味輪關鍵字</span>
              <span>{activeSheetBean.notes}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                onApplyBeanRecipe(activeSheetBean.id);
                handleCloseSheet();
              }}
              className="w-full py-3 px-6 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              套用此豆單手沖儀式
            </button>
          </>
        )}
      </ModalSheet>
    </div>
  );
}
