import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
} from 'lucide-react';
import {
  formatNTD,
  getGearById,
  getGearVariant,
  type BagEntry,
  type GearId,
  type Reservation,
  type RouteView,
} from '../data/catalog';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface BagCheckoutViewProps {
  bag: BagEntry[];
  activeReservation: Reservation | null;
  onUpdateQty: (gearId: GearId, variantKey: string, delta: number) => void;
  onRemoveItem: (gearId: GearId, variantKey: string) => void;
  onClearBagAfterOrder: () => void;
  onBack: () => void;
  onNavigate: (view: RouteView) => void;
}

export function BagCheckoutView({
  bag,
  activeReservation,
  onUpdateQty,
  onRemoveItem,
  onClearBagAfterOrder,
  onBack,
  onNavigate,
}: BagCheckoutViewProps) {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [payment, setPayment] = useState<'applepay' | 'card'>('applepay');
  const [completedOrderCode, setCompletedOrderCode] = useState<string | null>(
    null,
  );

  const totalItems = bag.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = bag.reduce((sum, entry) => {
    const item = getGearById(entry.gearId);
    const variant = getGearVariant(item, entry.variantKey);
    return sum + variant.priceNtd * entry.quantity;
  }, 0);
  const shipping = bag.length > 0 && fulfillment === 'delivery' ? 120 : 0;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    if (bag.length === 0) return;
    const code = `RA${new Date().getFullYear()}${String(
      Math.floor(1000 + Math.random() * 9000),
    )}`;
    setCompletedOrderCode(code);
    onClearBagAfterOrder();
  };

  if (completedOrderCode) {
    return (
      <div className="max-w-lg mx-auto py-8 lg:py-16 flex flex-col items-center text-center gap-5">
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="w-8 h-8" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-2">
          <span className="font-mono-tabular text-xs font-medium text-secondary">
            訂單編號 #{completedOrderCode}
          </span>
          <h1 className="font-headline text-2xl lg:text-3xl font-medium text-on-surface">
            感謝您的典藏選購
          </h1>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            我們已收到您的訂單，將為您細心備妥典藏手沖器物與專屬禮盒包裝。
            {fulfillment === 'pickup'
              ? ' 今日 14:00 後可至 Reserve Atelier 信義旗艦門市吧台領取。'
              : ' 出貨後我們將寄送物流追蹤碼。'}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors"
          >
            返回探索首頁
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ritual')}
            className="px-6 py-2.5 rounded-full bg-surface-lowest border border-outline-variant text-on-surface text-sm font-semibold hover:bg-surface-low transition-colors"
          >
            開始手沖儀式
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <div className="hidden lg:flex items-center justify-between gap-4 border-b border-outline-variant pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>返回上一頁</span>
        </button>
        <h1 className="font-headline text-2xl font-medium text-on-surface">
          購物袋結帳
        </h1>
        <span className="font-mono-tabular text-xs text-secondary">
          {totalItems} 件器物
        </span>
      </div>

      {bag.length === 0 ? (
        <div className="rounded-lg bg-surface-lowest border border-outline-variant p-10 lg:p-16 flex flex-col items-center text-center gap-4">
          <ShoppingBag
            className="w-10 h-10 text-outline"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-xl font-medium text-on-surface">
              購物袋目前是空的
            </h2>
            <p className="text-sm text-on-surface-variant">
              探索職人手工沖煮器物，為每日手沖儀式挑選理想夥伴。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('gear')}
            className="mt-2 px-6 py-2.5 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors"
          >
            前往選物商店
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Items + Fulfillment + Payment */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {activeReservation && (
              <div className="rounded-lg bg-surface-low border border-outline-variant p-4 flex items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5 text-sm">
                  <span className="font-semibold text-primary">
                    已預約門市吧台現沖 · #{activeReservation.code}
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    {activeReservation.storeName} · {activeReservation.beanName}（
                    {activeReservation.temperature === 'hot' ? '熱' : '冰'}）
                  </span>
                </div>
                <span className="font-mono-tabular text-xs font-medium text-secondary shrink-0">
                  現場取餐
                </span>
              </div>
            )}

            {/* Order Items Section */}
            <section aria-label="選購器具清單" className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-headline text-xl font-medium text-on-surface">
                  選購清單
                </h2>
                <span className="font-mono-tabular text-xs font-medium text-secondary">
                  {totalItems} 件器物
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {bag.map((entry) => {
                  const item = getGearById(entry.gearId);
                  const variant = getGearVariant(item, entry.variantKey);
                  return (
                    <article
                      key={`${entry.gearId}::${entry.variantKey}`}
                      className="rounded-lg bg-surface-lowest border border-outline-variant p-4 flex items-center gap-4"
                    >
                      <div className="w-20 h-20 rounded overflow-hidden bg-surface-low shrink-0">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.displayName}
                          className="w-full h-full object-cover block"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[15px] font-semibold text-on-surface truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            aria-label={`移除 ${item.name}`}
                            onClick={() =>
                              onRemoveItem(entry.gearId, entry.variantKey)
                            }
                            className="p-1 text-outline hover:text-error transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="text-xs text-on-surface-variant">
                          {variant.label}
                        </span>
                        <div className="flex items-center justify-between gap-3 pt-1">
                          <span className="font-mono-tabular text-sm lg:text-base font-medium text-on-surface">
                            {formatNTD(variant.priceNtd * entry.quantity)}
                          </span>
                          <div
                            role="group"
                            aria-label={`${item.name} 數量`}
                            className="inline-flex items-center rounded-full bg-surface-low border border-outline-variant p-0.5"
                          >
                            <button
                              type="button"
                              aria-label={`減少 ${item.name} 數量`}
                              onClick={() =>
                                onUpdateQty(entry.gearId, entry.variantKey, -1)
                              }
                              className="inline-flex items-center justify-center w-7 h-7 rounded-full text-on-surface hover:bg-surface-high transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-6 text-center font-mono-tabular text-xs font-medium text-on-surface">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`增加 ${item.name} 數量`}
                              onClick={() =>
                                onUpdateQty(entry.gearId, entry.variantKey, 1)
                              }
                              className="inline-flex items-center justify-center w-7 h-7 rounded-full text-on-surface hover:bg-surface-high transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Fulfillment Method */}
            <section aria-label="取貨與配送方式" className="flex flex-col gap-3">
              <h2 className="font-headline text-xl font-medium text-on-surface">
                取貨方式
              </h2>
              <div
                role="group"
                aria-label="選擇取貨或配送方式"
                className="flex flex-wrap items-center gap-2.5"
              >
                <button
                  type="button"
                  aria-pressed={fulfillment === 'pickup'}
                  onClick={() => setFulfillment('pickup')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-150 ${
                    fulfillment === 'pickup'
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low'
                  }`}
                >
                  門市自取 · 免運
                </button>
                <button
                  type="button"
                  aria-pressed={fulfillment === 'delivery'}
                  onClick={() => setFulfillment('delivery')}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-150 ${
                    fulfillment === 'delivery'
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low'
                  }`}
                >
                  宅配寄送 · NT$ 120
                </button>
              </div>

              <div className="rounded-lg bg-surface-lowest border border-outline-variant p-4 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[15px] font-semibold text-on-surface">
                    {fulfillment === 'pickup'
                      ? 'Reserve Atelier 信義旗艦門市'
                      : '黑貓低溫 / 常溫宅配'}
                  </span>
                  <span className="text-xs font-semibold text-secondary shrink-0">
                    {fulfillment === 'pickup' ? '今日備妥' : '2–3 個工作天'}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant">
                  {fulfillment === 'pickup'
                    ? '台北市信義區松高路 18 號 1F · 14:00 後可至典藏吧台領取。'
                    : '台北市大安區敦化南路二段 97 號 5F · 出貨後將傳送物流追蹤碼。'}
                </p>
              </div>
            </section>

            {/* Payment Method */}
            <section aria-label="付款方式" className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-headline text-xl font-medium text-on-surface">
                  付款方式
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-on-surface-variant">
                  <Lock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>加密結帳</span>
                </span>
              </div>
              <div
                role="group"
                aria-label="選擇付款工具"
                className="grid grid-cols-2 gap-3"
              >
                <button
                  type="button"
                  aria-pressed={payment === 'applepay'}
                  onClick={() => setPayment('applepay')}
                  className={`rounded-lg bg-surface-lowest p-4 flex flex-col items-start gap-1 text-left transition-colors duration-150 ${
                    payment === 'applepay'
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant hover:border-primary/60'
                  }`}
                >
                  <Smartphone
                    className={`w-5 h-5 ${
                      payment === 'applepay'
                        ? 'text-primary'
                        : 'text-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-[15px] font-semibold text-on-surface">
                    Apple Pay
                  </span>
                  <span className="text-xs text-on-surface-variant">
                    一鍵快速授權
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={payment === 'card'}
                  onClick={() => setPayment('card')}
                  className={`rounded-lg bg-surface-lowest p-4 flex flex-col items-start gap-1 text-left transition-colors duration-150 ${
                    payment === 'card'
                      ? 'border-2 border-primary'
                      : 'border border-outline-variant hover:border-primary/60'
                  }`}
                >
                  <CreditCard
                    className={`w-5 h-5 ${
                      payment === 'card'
                        ? 'text-primary'
                        : 'text-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-[15px] font-semibold text-on-surface">
                    信用卡
                  </span>
                  <span className="font-mono-tabular text-xs text-on-surface-variant">
                    •••• 4821
                  </span>
                </button>
              </div>
            </section>
          </div>

          {/* Right Column: Order Summary & Checkout CTA */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-4">
            <section
              aria-label="金額明細"
              className="rounded-lg bg-surface-lowest border border-outline-variant p-5 flex flex-col gap-3"
            >
              <h2 className="font-headline text-lg font-medium text-on-surface pb-2 border-b border-outline-variant">
                金額明細
              </h2>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-on-surface-variant">商品小計</span>
                <span className="font-mono-tabular text-on-surface">
                  {formatNTD(subtotal)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-on-surface-variant">典藏禮盒包裝</span>
                <span className="font-mono-tabular text-secondary">免費</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-on-surface-variant">配送費用</span>
                <span className="font-mono-tabular text-on-surface">
                  {formatNTD(shipping)}
                </span>
              </div>
              <div className="pt-3 border-t border-outline-variant flex items-baseline justify-between gap-4">
                <span className="text-base font-semibold text-on-surface">
                  應付總計
                </span>
                <span className="font-mono-tabular text-lg font-medium text-on-surface">
                  {formatNTD(total)}
                </span>
              </div>
            </section>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <CheckCircle2 className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>確認付款 {formatNTD(total)}</span>
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
