import type { ReactNode } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Coffee,
  Compass,
  Heart,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  Timer,
} from 'lucide-react';
import type { RouteView } from '../data/catalog';

interface AppShellProps {
  activeView: RouteView;
  onNavigate: (view: RouteView) => void;
  onBack: () => void;
  bagCount: number;
  pageTitle: string;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onOpenCuppingGuide?: () => void;
  onOpenRitualParams?: () => void;
  children: ReactNode;
}

const NAV_ITEMS: { id: Exclude<RouteView, 'gear-detail'>; label: string; icon: typeof Compass }[] = [
  { id: 'explore', label: '探索', icon: Compass },
  { id: 'beans', label: '豆單', icon: Coffee },
  { id: 'ritual', label: '手沖', icon: Timer },
  { id: 'gear', label: '選物', icon: Store },
  { id: 'bag', label: '購物袋', icon: ShoppingBag },
];

const DESKTOP_LINKS: { id: Exclude<RouteView, 'gear-detail' | 'bag'>; label: string }[] = [
  { id: 'explore', label: '探索' },
  { id: 'beans', label: '單品豆單' },
  { id: 'ritual', label: '手沖儀式' },
  { id: 'gear', label: '職人選物' },
];

export function AppShell({
  activeView,
  onNavigate,
  onBack,
  bagCount,
  pageTitle,
  isFavorite = false,
  onToggleFavorite,
  onOpenCuppingGuide,
  onOpenRitualParams,
  children,
}: AppShellProps) {
  const isFocusedFlow = activeView === 'gear-detail' || activeView === 'bag';
  const currentTab: Exclude<RouteView, 'gear-detail'> =
    activeView === 'gear-detail' ? 'gear' : activeView;

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* Desktop Top Navigation Bar (Strict 3-zone contract) */}
      <header className="hidden lg:flex sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="w-full max-w-6xl mx-auto px-8 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="font-headline text-xl font-semibold tracking-tight text-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded"
          >
            Reserve Atelier
          </button>

          {/* Zone 2: 4 single-line text nav links */}
          <nav aria-label="主導覽列" className="flex items-center gap-8">
            {DESKTOP_LINKS.map((link) => {
              const active = currentTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onNavigate(link.id)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                    active
                      ? 'text-primary border-primary'
                      : 'text-on-surface-variant border-transparent hover:text-on-surface hover:border-outline-variant'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => onNavigate('bag')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>購物袋</span>
            <span className="font-mono-tabular text-xs opacity-90">({bagCount})</span>
          </button>
        </div>
      </header>

      {/* Mobile Compact Sticky Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-surface border-b border-outline-variant px-5 h-14 flex items-center justify-between gap-3">
        {isFocusedFlow ? (
          <>
            <button
              type="button"
              onClick={onBack}
              aria-label={activeView === 'bag' ? '返回上一頁' : '返回手沖器具選物'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <h1 className="text-base font-semibold text-on-surface truncate">
              {pageTitle}
            </h1>
            {activeView === 'gear-detail' && onToggleFavorite ? (
              <button
                type="button"
                aria-pressed={isFavorite}
                aria-label="收藏此器具"
                onClick={onToggleFavorite}
                className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isFavorite
                    ? 'bg-surface-lowest border-secondary text-secondary'
                    : 'bg-surface-lowest border-outline-variant text-on-surface hover:bg-surface-low'
                }`}
              >
                <Heart
                  className="w-[18px] h-[18px]"
                  fill={isFavorite ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            ) : (
              <span className="w-10 h-10 shrink-0" aria-hidden="true" />
            )}
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="flex items-center gap-2.5 min-w-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
            >
              <span
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-on-primary shrink-0"
                aria-hidden="true"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2L14.39 8.26L21 9.27L16.5 13.14L17.82 19.73L12 16.27L6.18 19.73L7.5 13.14L3 9.27L9.61 8.26L12 2Z" />
                </svg>
              </span>
              <span className="flex flex-col min-w-0">
                <span className="text-[10px] font-semibold tracking-wider text-secondary leading-none">
                  Reserve Atelier
                </span>
                <span className="text-[15px] font-semibold text-on-surface truncate leading-tight mt-0.5">
                  {pageTitle}
                </span>
              </span>
            </button>

            {activeView === 'beans' && onOpenCuppingGuide ? (
              <button
                type="button"
                aria-label="開啟風味品鑑指南"
                onClick={onOpenCuppingGuide}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low transition-colors duration-150 shrink-0"
              >
                <BookOpen className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            ) : activeView === 'ritual' && onOpenRitualParams ? (
              <button
                type="button"
                aria-label="調整粉水比例與參數"
                onClick={onOpenRitualParams}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low transition-colors duration-150 shrink-0"
              >
                <SlidersHorizontal className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                aria-label="檢視購物袋"
                onClick={() => onNavigate('bag')}
                className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low transition-colors duration-150 shrink-0"
              >
                <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
                {bagCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary font-mono-tabular text-[11px] font-medium flex items-center justify-center">
                    {bagCount}
                  </span>
                )}
              </button>
            )}
          </>
        )}
      </header>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-md lg:max-w-6xl mx-auto px-5 lg:px-8 pt-6 lg:pt-10 pb-24 lg:pb-14">
        {children}
      </main>

      {/* Desktop Subtle Footer */}
      <footer className="hidden lg:block border-t border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-8 py-6 flex items-center justify-between gap-6 text-xs text-on-surface-variant">
          <div className="flex items-center gap-3">
            <span className="font-headline text-sm font-medium text-on-surface">
              Reserve Atelier
            </span>
            <span aria-hidden="true">·</span>
            <span>台北 101 典藏門市</span>
            <span aria-hidden="true">·</span>
            <span>信義旗艦門市</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('beans')}
              className="hover:text-on-surface transition-colors"
            >
              單品豆風味誌
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ritual')}
              className="hover:text-on-surface transition-colors"
            >
              V60 手沖計時
            </button>
            <button
              type="button"
              onClick={() => onNavigate('gear')}
              className="hover:text-on-surface transition-colors"
            >
              職人手沖選物
            </button>
            <span className="text-outline">© 2026 Reserve Atelier</span>
          </div>
        </div>
      </footer>

      {/* Mobile Fixed 5-Tab Bottom Bar */}
      <nav
        aria-label="行動版主導覽列"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-surface-lowest/95 backdrop-blur-sm border-t border-outline-variant"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 h-15 px-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => onNavigate(item.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary ${
                  active
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="relative">
                  <Icon
                    className="w-5 h-5"
                    strokeWidth={active ? 2.25 : 1.75}
                    aria-hidden="true"
                  />
                  {item.id === 'bag' && bagCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 min-w-4 h-4 px-1 rounded-full bg-primary text-on-primary font-mono-tabular text-[10px] leading-none flex items-center justify-center">
                      {bagCount}
                    </span>
                  )}
                </span>
                <span className={`text-[11px] leading-tight ${active ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
