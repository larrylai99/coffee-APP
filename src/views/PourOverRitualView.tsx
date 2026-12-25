import { useEffect, useState } from 'react';
import {
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  BEANS,
  IMAGES,
  formatNTD,
  formatSeconds,
  getBeanById,
  getGearById,
  type BeanId,
  type GearId,
} from '../data/catalog';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ModalSheet } from '../components/ModalSheet';

interface PourOverRitualViewProps {
  activeBeanId: BeanId;
  onSelectBean: (id: BeanId) => void;
  onSelectGear: (id: GearId) => void;
  externalParamsOpen: boolean;
  onCloseExternalParams: () => void;
}

export function PourOverRitualView({
  activeBeanId,
  onSelectBean,
  onSelectGear,
  externalParamsOpen,
  onCloseExternalParams,
}: PourOverRitualViewProps) {
  const bean = getBeanById(activeBeanId);
  const kettle = getGearById('kettle');

  const [coffeeGrams, setCoffeeGrams] = useState<number>(18);
  const [brewRatio, setBrewRatio] = useState<number>(bean.ratio);
  const [elapsed, setElapsed] = useState<number>(0);
  const [running, setRunning] = useState<boolean>(false);
  const [localParamsOpen, setLocalParamsOpen] = useState<boolean>(false);

  // Sync recipe parameters and reset timer when switching bean
  useEffect(() => {
    setRunning(false);
    setElapsed(0);
    setBrewRatio(bean.ratio);
  }, [bean.id, bean.ratio]);

  // Real-time elapsed timer tick (keep state updater pure)
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => Math.min(bean.totalSeconds, prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, bean.totalSeconds]);

  // Stop timer once total brew duration is reached
  useEffect(() => {
    if (running && elapsed >= bean.totalSeconds) {
      setRunning(false);
    }
  }, [running, elapsed, bean.totalSeconds]);

  const totalWater = coffeeGrams * brewRatio;

  let activeStageIdx = 0;
  for (let i = 0; i < bean.stages.length; i++) {
    if (elapsed >= bean.stages[i].start) {
      activeStageIdx = i;
    }
  }
  const activeStage = bean.stages[activeStageIdx];
  const currentTargetWater = Math.round(totalWater * activeStage.waterFraction);
  const isComplete = elapsed >= bean.totalSeconds;

  const badgeLabel = isComplete
    ? '萃取完成 · 輕搖分享壺出杯'
    : elapsed === 0 && !running
      ? '準備階段 · 預熱濾紙'
      : activeStage.badgeText;

  const paramsOpen = localParamsOpen || externalParamsOpen;
  const closeParams = () => {
    setLocalParamsOpen(false);
    onCloseExternalParams();
  };

  const handleToggleTimer = () => {
    if (running) {
      setRunning(false);
    } else {
      if (isComplete) setElapsed(0);
      setRunning(true);
    }
  };

  const handleReset = () => {
    setRunning(false);
    setElapsed(0);
  };

  const buttonLabel = running
    ? '暫停計時'
    : isComplete
      ? '重新開始儀式'
      : elapsed > 0
        ? '繼續沖煮計時'
        : '開始沖煮儀式';

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* Active Bean & Cup Size Header */}
      <section aria-label="單品豆與濾杯選擇" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[26px] lg:text-[36px] font-medium text-on-surface leading-tight">
              {bean.ritualTitle}
            </h1>
            <p className="text-xs lg:text-sm text-on-surface-variant">
              {bean.ritualNotes}
            </p>
          </div>
          <span className="font-mono-tabular text-xs font-medium text-secondary shrink-0">
            {bean.roast}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div
            role="group"
            aria-label="選擇沖煮杯數"
            className="flex items-center gap-2"
          >
            {[
              { grams: 18, label: '單人份 · 18g' },
              { grams: 30, label: '雙人份 · 30g' },
            ].map((opt) => {
              const active = coffeeGrams === opt.grams;
              return (
                <button
                  key={opt.grams}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCoffeeGrams(opt.grams)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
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

          <button
            type="button"
            onClick={() => setLocalParamsOpen(true)}
            className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-lowest border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-low transition-colors duration-150"
          >
            <SlidersHorizontal className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>調整配方與豆單</span>
          </button>
        </div>
      </section>

      {/* Main Ritual Grid: Timer Hero Left, Timeline Right on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-6 flex flex-col gap-5">
          {/* Hero Timer & Live Target Water Card */}
          <section
            aria-label="手沖計時儀表"
            className="rounded-lg bg-surface-lowest border border-outline-variant p-4 lg:p-6 flex flex-col gap-5"
          >
            <div className="relative rounded overflow-hidden bg-surface-low">
              <ImageWithFallback
                src={IMAGES.v60CopperRitual}
                alt="手沖壺穩定注水進入白色 V60 陶瓷濾杯"
                className="w-full h-40 lg:h-52 object-cover block"
                fallbackLabel="V60 穩定注水"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 via-black/20 to-transparent"
              />
              <span className="absolute bottom-3 left-3.5 text-xs font-semibold text-white">
                {badgeLabel}
              </span>
            </div>

            {/* Large Typographic Timer & Water Target */}
            <div className="grid grid-cols-2 gap-4 items-end">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  經過時間
                </span>
                <div className="font-mono-tabular text-[34px] lg:text-[48px] leading-none text-on-surface">
                  {formatSeconds(elapsed)}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  目前目標注水量
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono-tabular text-[34px] lg:text-[48px] leading-none text-primary">
                    {currentTargetWater}
                  </span>
                  <span className="font-mono-tabular text-sm lg:text-base text-on-surface-variant">
                    / {totalWater}ml
                  </span>
                </div>
              </div>
            </div>

            {/* 4-Segment Stage Progress Bar */}
            <div className="flex flex-col gap-2">
              <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                {bean.stages.map((stage, idx) => {
                  const pct =
                    elapsed >= stage.end
                      ? 100
                      : elapsed > stage.start
                        ? Math.min(
                            100,
                            Math.max(
                              6,
                              ((elapsed - stage.start) / (stage.end - stage.start)) *
                                100,
                            ),
                          )
                        : 0;
                  return (
                    <div
                      key={stage.name}
                      className="h-1.5 rounded-full bg-surface-high overflow-hidden"
                    >
                      <div
                        className="h-full bg-primary transition-[width] duration-300 ease-out"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center justify-between font-mono-tabular text-[11px] text-outline">
                <span>{formatSeconds(bean.stages[0].start)}</span>
                <span>{formatSeconds(bean.stages[1].start)}</span>
                <span>{formatSeconds(bean.stages[2].start)}</span>
                <span>{formatSeconds(bean.totalSeconds)}</span>
              </div>
            </div>

            {/* Primary Timer Controls */}
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleToggleTimer}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {running ? (
                  <Pause className="w-[18px] h-[18px]" aria-hidden="true" />
                ) : (
                  <Play className="w-[18px] h-[18px]" aria-hidden="true" />
                )}
                <span>{buttonLabel}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="重新設定計時器"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <RotateCcw className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Compact Recipe Parameters Strip */}
          <section
            aria-label="沖煮配方參數"
            className="rounded-lg bg-surface-low border border-outline-variant p-4 lg:p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-[15px] font-semibold text-on-surface">
                配方參數總覽
              </h2>
              <button
                type="button"
                onClick={() => setLocalParamsOpen(true)}
                className="text-xs font-semibold text-primary hover:underline"
              >
                調整粉水比例
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3 pt-3 border-t border-outline-variant">
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  咖啡粉量
                </span>
                <span className="font-mono-tabular text-base font-medium text-on-surface">
                  {coffeeGrams}g
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  粉水比例
                </span>
                <span className="font-mono-tabular text-base font-medium text-on-surface">
                  1:{brewRatio}
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  理想水溫
                </span>
                <span className="font-mono-tabular text-base font-medium text-secondary">
                  {bean.tempCelsius}°C
                </span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-on-surface-variant">
                  研磨刻度
                </span>
                <span className="text-sm font-semibold text-on-surface">
                  {bean.grindLabel}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Step-by-step Pour Timeline + Recommended Gear */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <section aria-label="分段注水引導" className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant pb-2">
              <h2 className="font-headline text-xl font-medium text-on-surface">
                注水節奏指南
              </h2>
              <span className="text-xs text-on-surface-variant">
                點選可跳轉各階段
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {bean.stages.map((stage, idx) => {
                const isActive = idx === activeStageIdx;
                const stageTarget = Math.round(totalWater * stage.waterFraction);
                const endLabel =
                  idx === bean.stages.length - 1
                    ? '完成'
                    : `${stageTarget}ml`;
                return (
                  <button
                    key={stage.name}
                    type="button"
                    onClick={() => setElapsed(stage.start)}
                    className={`w-full text-left rounded-lg bg-surface-lowest border p-4 flex flex-col gap-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? 'border-primary'
                        : 'border-outline-variant hover:border-primary/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 w-full">
                      <span className="flex items-center gap-2">
                        <span
                          className={`font-mono-tabular text-xs font-medium ${
                            isActive ? 'text-primary' : 'text-outline'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-[15px] font-semibold text-on-surface">
                          {stage.name}
                        </span>
                      </span>
                      <span
                        className={`font-mono-tabular text-xs shrink-0 ${
                          isActive
                            ? 'text-secondary font-medium'
                            : 'text-on-surface-variant'
                        }`}
                      >
                        {formatSeconds(stage.start)} – {formatSeconds(stage.end)} ·{' '}
                        {endLabel}
                      </span>
                    </div>
                    <p className="text-xs lg:text-sm text-on-surface-variant leading-relaxed pl-6">
                      {stage.description(stageTarget, totalWater)}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Quick Gear Shop Link Card */}
          <section aria-label="推薦手沖器具" className="flex flex-col gap-3">
            <h2 className="font-headline text-xl font-medium text-on-surface">
              本儀式使用器具
            </h2>
            <button
              type="button"
              onClick={() => onSelectGear(kettle.id)}
              className="w-full text-left rounded-lg bg-surface-lowest border border-outline-variant p-4 flex items-center gap-4 hover:border-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <div className="w-16 h-16 rounded overflow-hidden bg-surface-low shrink-0">
                <ImageWithFallback
                  src={kettle.image}
                  alt={kettle.displayName}
                  className="w-full h-full object-cover block"
                />
              </div>
              <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                <span className="text-[11px] font-semibold text-secondary">
                  Reserve 質感選物
                </span>
                <span className="text-[15px] font-semibold text-on-surface truncate">
                  {kettle.displayName}
                </span>
                <span className="font-mono-tabular text-xs text-on-surface-variant">
                  {formatNTD(kettle.variants[0].priceNtd)} · 查看器具規格
                </span>
              </div>
              <ChevronRight
                className="w-5 h-5 text-on-surface-variant shrink-0"
                aria-hidden="true"
              />
            </button>
          </section>
        </div>
      </div>

      {/* Expandable Recipe Parameters Modal Sheet */}
      <ModalSheet
        open={paramsOpen}
        onClose={closeParams}
        eyebrow="沖煮配方設定"
        title="調整沖煮比例與豆單"
        closeLabel="關閉參數設定"
      >
        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-on-surface">切換單品豆</span>
          <div className="flex flex-col gap-2">
            {BEANS.map((b) => {
              const selected = b.id === activeBeanId;
              return (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onSelectBean(b.id)}
                  className={`text-left rounded-lg border p-3 flex items-center justify-between gap-3 transition-colors duration-150 ${
                    selected
                      ? 'border-primary bg-surface-low'
                      : 'border-outline-variant bg-surface-lowest hover:bg-surface-low'
                  }`}
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-sm font-semibold text-on-surface truncate">
                      {b.name}
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      {b.roast} · {b.tempCelsius}°C · 1:{b.ratio}
                    </span>
                  </div>
                  <span className="font-mono-tabular text-xs text-secondary shrink-0">
                    {b.timeLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-on-surface">粉水比例</span>
          <div className="grid grid-cols-4 gap-2">
            {[
              { val: 14, label: '1:14' },
              { val: 15, label: '1:15' },
              { val: 16, label: '1:16' },
              { val: 17, label: '1:17' },
            ].map((opt) => {
              const active = brewRatio === opt.val;
              return (
                <button
                  key={opt.val}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setBrewRatio(opt.val)}
                  className={`py-2.5 rounded-full font-mono-tabular text-xs font-medium transition-colors duration-150 ${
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
          <p className="text-xs text-on-surface-variant pt-1">
            目前總目標水量為{' '}
            <span className="font-mono-tabular font-semibold text-on-surface">
              {totalWater}ml
            </span>
            （{coffeeGrams}g 咖啡粉 × {brewRatio}）。
          </p>
        </div>

        <button
          type="button"
          onClick={closeParams}
          className="w-full py-3 px-6 rounded-full bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors duration-150"
        >
          套用配方參數
        </button>
      </ModalSheet>
    </div>
  );
}
