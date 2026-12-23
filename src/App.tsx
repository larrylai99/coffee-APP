import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  DEFAULT_BAG,
  getBeanById,
  getGearById,
  type BagEntry,
  type BeanId,
  type GearId,
  type Reservation,
  type RouteView,
} from './data/catalog';
import { AppShell } from './components/AppShell';
import { ExploreHomeView } from './views/ExploreHomeView';
import { BeanJournalView } from './views/BeanJournalView';
import { PourOverRitualView } from './views/PourOverRitualView';
import { GearShopView } from './views/GearShopView';
import { GearDetailView } from './views/GearDetailView';
import { BagCheckoutView } from './views/BagCheckoutView';

const STORAGE_KEYS = {
  bag: 'reserve_atelier_bag_v1',
  bean: 'reserve_atelier_active_bean_v1',
  favorites: 'reserve_atelier_favorites_v1',
  reservation: 'reserve_atelier_reservation_v1',
} as const;

const PAGE_TITLES: Record<RouteView, string> = {
  explore: '探索首頁',
  beans: '單品豆風味誌',
  ritual: '手沖沖煮儀式',
  gear: '手沖器具選物',
  'gear-detail': '器具規格詳情',
  bag: '購物袋結帳',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [view, setView] = useState<RouteView>('explore');
  const [history, setHistory] = useState<RouteView[]>([]);
  const [selectedGearId, setSelectedGearId] = useState<GearId>('kettle');

  const [activeBeanId, setActiveBeanId] = useState<BeanId>(() =>
    readStorage<BeanId>(STORAGE_KEYS.bean, 'yirgacheffe'),
  );
  const [bag, setBag] = useState<BagEntry[]>(() =>
    readStorage<BagEntry[]>(STORAGE_KEYS.bag, DEFAULT_BAG),
  );
  const [favorites, setFavorites] = useState<GearId[]>(() =>
    readStorage<GearId[]>(STORAGE_KEYS.favorites, []),
  );
  const [activeReservation, setActiveReservation] = useState<Reservation | null>(() =>
    readStorage<Reservation | null>(STORAGE_KEYS.reservation, null),
  );

  const [cuppingGuideOpen, setCuppingGuideOpen] = useState(false);
  const [ritualParamsOpen, setRitualParamsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch {
      // Ignore storage quota issues
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bean, JSON.stringify(activeBeanId));
    } catch {
      // Ignore storage quota issues
    }
  }, [activeBeanId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota issues
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.reservation,
        JSON.stringify(activeReservation),
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [activeReservation]);

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const navigate = useCallback(
    (next: RouteView) => {
      if (next !== view) {
        setHistory((prev) => [...prev.slice(-10), view]);
        setView(next);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      setCuppingGuideOpen(false);
      setRitualParamsOpen(false);
    },
    [view],
  );

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setView(view === 'gear-detail' ? 'gear' : 'explore');
        return prev;
      }
      const next = prev[prev.length - 1];
      setView(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return prev.slice(0, -1);
    });
  }, [view]);

  const handleSelectGear = useCallback(
    (id: GearId) => {
      setSelectedGearId(id);
      navigate('gear-detail');
    },
    [navigate],
  );

  const handleAddToBag = useCallback(
    (gearId: GearId, variantKey: string, qty = 1, goToBag = false) => {
      setBag((prev) => {
        const idx = prev.findIndex(
          (entry) => entry.gearId === gearId && entry.variantKey === variantKey,
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(9, updated[idx].quantity + qty),
          };
          return updated;
        }
        return [...prev, { gearId, variantKey, quantity: Math.min(9, qty) }];
      });
      const item = getGearById(gearId);
      setToastMessage(`已將「${item.name}」加入購物袋`);
      if (goToBag) {
        navigate('bag');
      }
    },
    [navigate],
  );

  const handleUpdateQty = useCallback(
    (gearId: GearId, variantKey: string, delta: number) => {
      setBag((prev) =>
        prev
          .map((entry) => {
            if (entry.gearId === gearId && entry.variantKey === variantKey) {
              return { ...entry, quantity: entry.quantity + delta };
            }
            return entry;
          })
          .filter((entry) => entry.quantity > 0)
          .map((entry) => ({
            ...entry,
            quantity: Math.min(9, entry.quantity),
          })),
      );
    },
    [],
  );

  const handleRemoveItem = useCallback((gearId: GearId, variantKey: string) => {
    setBag((prev) =>
      prev.filter(
        (entry) => !(entry.gearId === gearId && entry.variantKey === variantKey),
      ),
    );
  }, []);

  const handleToggleFavorite = useCallback(() => {
    setFavorites((prev) => {
      const exists = prev.includes(selectedGearId);
      const item = getGearById(selectedGearId);
      setToastMessage(exists ? `已取消收藏「${item.name}」` : `已收藏「${item.name}」`);
      return exists
        ? prev.filter((id) => id !== selectedGearId)
        : [...prev, selectedGearId];
    });
  }, [selectedGearId]);

  const handleApplyBeanRecipe = useCallback(
    (beanId: BeanId) => {
      setActiveBeanId(beanId);
      const bean = getBeanById(beanId);
      setToastMessage(`已套用「${bean.name}」手沖配方`);
      navigate('ritual');
    },
    [navigate],
  );

  const handleConfirmReservation = useCallback((reservation: Reservation) => {
    setActiveReservation(reservation);
    setToastMessage(`已預約 ${reservation.storeName} · #${reservation.code}`);
  }, []);

  const bagCount = bag.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <AppShell
      activeView={view}
      onNavigate={navigate}
      onBack={goBack}
      bagCount={bagCount}
      pageTitle={PAGE_TITLES[view]}
      isFavorite={favorites.includes(selectedGearId)}
      onToggleFavorite={handleToggleFavorite}
      onOpenCuppingGuide={() => setCuppingGuideOpen(true)}
      onOpenRitualParams={() => setRitualParamsOpen(true)}
    >
      {view === 'explore' && (
        <ExploreHomeView
          onNavigate={navigate}
          onSelectGear={handleSelectGear}
          activeReservation={activeReservation}
          onConfirmReservation={handleConfirmReservation}
        />
      )}

      {view === 'beans' && (
        <BeanJournalView
          onApplyBeanRecipe={handleApplyBeanRecipe}
          externalGuideOpen={cuppingGuideOpen}
          onCloseExternalGuide={() => setCuppingGuideOpen(false)}
        />
      )}

      {view === 'ritual' && (
        <PourOverRitualView
          activeBeanId={activeBeanId}
          onSelectBean={(id) => {
            setActiveBeanId(id);
            const bean = getBeanById(id);
            setToastMessage(`已切換至「${bean.name}」`);
          }}
          onSelectGear={handleSelectGear}
          externalParamsOpen={ritualParamsOpen}
          onCloseExternalParams={() => setRitualParamsOpen(false)}
        />
      )}

      {view === 'gear' && (
        <GearShopView
          onSelectGear={handleSelectGear}
          onQuickAdd={(gearId, variantKey) =>
            handleAddToBag(gearId, variantKey, 1, false)
          }
        />
      )}

      {view === 'gear-detail' && (
        <GearDetailView
          gearId={selectedGearId}
          isFavorite={favorites.includes(selectedGearId)}
          onToggleFavorite={handleToggleFavorite}
          onBack={goBack}
          onOpenRitual={() => navigate('ritual')}
          onAddToBag={(gearId, variantKey, qty) =>
            handleAddToBag(gearId, variantKey, qty, true)
          }
        />
      )}

      {view === 'bag' && (
        <BagCheckoutView
          bag={bag}
          activeReservation={activeReservation}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearBagAfterOrder={() => setBag([])}
          onBack={goBack}
          onNavigate={navigate}
        />
      )}

      {/* Subtle Non-Blocking Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-8 left-1/2 -translate-x-1/2 z-40 max-w-[90vw] px-4 py-2.5 rounded-full bg-inverse-surface text-inverse-on-surface text-xs font-medium flex items-center gap-2 shadow-lg animate-fade-in whitespace-nowrap"
        >
          <Check className="w-3.5 h-3.5 text-on-primary-container shrink-0" aria-hidden="true" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </AppShell>
  );
}
