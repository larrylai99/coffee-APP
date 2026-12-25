import reserveBarHeroImg from '../assets/images/reserve_bar_hero_1798013114110.jpg';
import v60CopperRitualImg from '../assets/images/v60_copper_ritual_1798013115174.jpg';
import kettleImg from '../assets/images/kettle_gear_thumb_1798013114283.jpg';
import dripperImg from '../assets/images/dripper_ceramic_thumb_1798013116219.jpg';
import grinderImg from '../assets/images/grinder_manual_thumb_1798013115880.jpg';
import scaleImg from '../assets/images/scale_digital_thumb_1798013116141.jpg';

export type RouteView =
  | 'explore'
  | 'beans'
  | 'ritual'
  | 'gear'
  | 'gear-detail'
  | 'bag';

export type BeanId = 'yirgacheffe' | 'geisha' | 'sumatra';
export type BeanCategory = 'all' | 'floral' | 'dark';

export type GearId = 'kettle' | 'dripper' | 'grinder' | 'scale';
export type GearCategory = 'all' | 'pour' | 'precision';

export interface PourStage {
  name: string;
  badgeText: string;
  start: number;
  end: number;
  waterFraction: number;
  description: (targetMl: number, totalMl: number) => string;
}

export interface BeanProfile {
  id: BeanId;
  category: Exclude<BeanCategory, 'all'>;
  name: string;
  ritualTitle: string;
  eyebrow: string;
  originMeta: string;
  altitude: string;
  process: string;
  roast: string;
  notes: string;
  ritualNotes: string;
  description: string;
  priceNtd: number;
  weightLabel: string;
  acidity: number;
  sweetness: number;
  body: number;
  ratio: number;
  tempCelsius: number;
  grindLabel: string;
  totalSeconds: number;
  timeLabel: string;
  coordinates: string;
  featured?: boolean;
  stages: PourStage[];
}

export interface GearVariant {
  key: string;
  label: string;
  priceNtd: number;
  weight: string;
}

export interface GearSpecCell {
  label: string;
  value: string;
}

export interface GearItem {
  id: GearId;
  category: Exclude<GearCategory, 'all'>;
  eyebrow: string;
  shortCategory: string;
  name: string;
  displayName: string;
  image: string;
  shortDesc: string;
  description: string;
  materialSummary: string;
  craftTitle: string;
  craftNote: string;
  craftBadge: string;
  pairedTitle: string;
  pairedRatio: string;
  pairedDesc: string;
  specs: GearSpecCell[];
  variants: GearVariant[];
}

export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  waitMinutes: number;
  pickupWindow: string;
}

export interface BagEntry {
  gearId: GearId;
  variantKey: string;
  quantity: number;
}

export interface Reservation {
  storeId: string;
  storeName: string;
  beanName: string;
  temperature: 'hot' | 'iced';
  priceNtd: number;
  waitMinutes: number;
  code: string;
}

export const IMAGES = {
  reserveBarHero: reserveBarHeroImg,
  v60CopperRitual: v60CopperRitualImg,
  kettle: kettleImg,
  dripper: dripperImg,
  grinder: grinderImg,
  scale: scaleImg,
} as const;

export const STORES: StoreLocation[] = [
  {
    id: 'taipei-101',
    name: '台北 101 典藏門市',
    address: '台北市信義區市府路 45 號 1F',
    waitMinutes: 8,
    pickupWindow: '8 分鐘取餐',
  },
  {
    id: 'xinyi-flagship',
    name: 'Reserve Atelier 信義旗艦門市',
    address: '台北市信義區松高路 18 號 1F',
    waitMinutes: 12,
    pickupWindow: '14:00 後可於吧台領取',
  },
];

export const BEANS: BeanProfile[] = [
  {
    id: 'yirgacheffe',
    category: 'floral',
    name: '衣索比亞 耶加雪菲',
    ritualTitle: '衣索比亞 耶加雪菲 日曬',
    eyebrow: '典藏首選 · 日曬處理',
    originMeta: '衣索比亞 · 日曬 · 2,050m',
    altitude: '2,050m',
    process: '日曬',
    roast: '淺中焙',
    notes: '白桃 · 佛手柑 · 蜂蜜餘韻',
    ritualNotes: '白桃 · 佛手柑 · 蜂蜜餘韻 · 使用 V60 陶瓷濾杯',
    description:
      '日曬乾燥帶出熟透白桃與蜂蜜香氣，尾韻綿長清甜。建議使用 V60 濾杯保留明亮層次。',
    priceNtd: 680,
    weightLabel: '250g',
    acidity: 4,
    sweetness: 5,
    body: 3,
    ratio: 16,
    tempCelsius: 92,
    grindLabel: '中細',
    totalSeconds: 150,
    timeLabel: '02:30',
    coordinates: '6.16° N · 38.20° E',
    featured: true,
    stages: [
      {
        name: '悶蒸喚醒',
        badgeText: '悶蒸喚醒 · 預熱濕潤',
        start: 0,
        end: 45,
        waterFraction: 40 / 288,
        description: (target) =>
          `由中心緩慢畫圓注入 ${target}ml 熱水，均勻浸潤粉層並釋放氣體。`,
      },
      {
        name: '第一段主注水',
        badgeText: '第一段主注水 · 帶出花果香',
        start: 45,
        end: 90,
        waterFraction: 160 / 288,
        description: (target) =>
          `以穩定細水柱同心圓注水至 ${target}ml，帶出明亮的白桃與佛手柑酸質。`,
      },
      {
        name: '第二段注水',
        badgeText: '第二段尾段注水 · 平衡甜感',
        start: 90,
        end: 125,
        waterFraction: 1,
        description: (_, total) =>
          `放慢流速維持粉床水位，溫柔補水至總水量 ${total}ml，提升蜂蜜甜感。`,
      },
      {
        name: '靜置萃取出杯',
        badgeText: '靜置萃取出杯 · 準備享用',
        start: 125,
        end: 150,
        waterFraction: 1,
        description: () =>
          '待濾杯內咖啡液完全滴濾後移開濾杯，輕搖分享壺使風味均勻融合。',
      },
    ],
  },
  {
    id: 'geisha',
    category: 'floral',
    name: '巴拿馬 翡翠莊園 藝伎',
    ritualTitle: '巴拿馬 翡翠莊園 藝伎',
    eyebrow: '水洗微批次 · 1,750m',
    originMeta: '巴拿馬 · 水洗 · 1,750m',
    altitude: '1,750m',
    process: '水洗',
    roast: '淺焙',
    notes: '茉莉花 · 香檸檬 · 水蜜桃茶感',
    ritualNotes: '茉莉花 · 香檸檬 · 水蜜桃茶感 · 使用 V60 陶瓷濾杯',
    description:
      '高海拔水洗處理呈現細緻茉莉花香與香檸檬酸質，入口如烏龍茶般絲滑乾淨。',
    priceNtd: 1280,
    weightLabel: '150g',
    acidity: 5,
    sweetness: 5,
    body: 2,
    ratio: 16,
    tempCelsius: 93,
    grindLabel: '中細',
    totalSeconds: 140,
    timeLabel: '02:20',
    coordinates: '8.78° N · 82.43° W',
    stages: [
      {
        name: '輕柔悶蒸',
        badgeText: '輕柔悶蒸 · 喚醒花香',
        start: 0,
        end: 35,
        waterFraction: 38 / 288,
        description: (target) =>
          `以 93°C 柔細水柱注入 ${target}ml，輕潤淺焙粉層喚醒茉莉花香氣。`,
      },
      {
        name: '花香萃取段',
        badgeText: '花香萃取段 · 穩速注水',
        start: 35,
        end: 80,
        waterFraction: 170 / 288,
        description: (target) =>
          `繞圈注水至 ${target}ml，保持粉床平坦以釋放清透香檸檬酸質。`,
      },
      {
        name: '茶感收尾段',
        badgeText: '茶感收尾段 · 細緻補水',
        start: 80,
        end: 115,
        waterFraction: 1,
        description: (_, total) =>
          `中心垂直注水至總水量 ${total}ml，避免擾動邊緣細粉保持乾淨度。`,
      },
      {
        name: '靜置出杯',
        badgeText: '靜置出杯 · 細品回甘',
        start: 115,
        end: 140,
        waterFraction: 1,
        description: () =>
          '待滴濾完成後輕搖壺身降溫至約 65°C，細品水蜜桃茶感與回甘。',
      },
    ],
  },
  {
    id: 'sumatra',
    category: 'dark',
    name: '蘇門答臘 曼特寧 典藏',
    ritualTitle: '蘇門答臘 曼特寧 典藏',
    eyebrow: '濕刨工藝 · 1,400m',
    originMeta: '蘇門答臘 · 濕刨法 · 1,400m',
    altitude: '1,400m',
    process: '濕刨',
    roast: '深焙',
    notes: '雪松木質 · 黑巧克力 · 焦糖厚實',
    ritualNotes: '雪松木質 · 黑巧克力 · 焦糖厚實 · 使用 V60 陶瓷濾杯',
    description:
      '傳統濕刨法賦予沉穩雪松木質與黑巧克力醇厚度，建議降低水溫減少苦澀感。',
    priceNtd: 580,
    weightLabel: '250g',
    acidity: 2,
    sweetness: 4,
    body: 5,
    ratio: 14,
    tempCelsius: 88,
    grindLabel: '中粗',
    totalSeconds: 165,
    timeLabel: '02:45',
    coordinates: '4.62° N · 96.84° E',
    stages: [
      {
        name: '低溫悶蒸',
        badgeText: '低溫悶蒸 · 柔化焦香',
        start: 0,
        end: 45,
        waterFraction: 40 / 252,
        description: (target) =>
          `以 88°C 溫潤注入 ${target}ml，讓深焙咖啡粉完整膨脹排氣。`,
      },
      {
        name: '醇厚主注水',
        badgeText: '醇厚主注水 · 帶出可可感',
        start: 45,
        end: 95,
        waterFraction: 155 / 252,
        description: (target) =>
          `緩慢且集中地繞小圈注水至 ${target}ml，萃出雪松與黑巧克力厚度。`,
      },
      {
        name: '焦糖平衡段',
        badgeText: '焦糖平衡段 · 降低苦澀',
        start: 95,
        end: 135,
        waterFraction: 1,
        description: (_, total) =>
          `大水柱柔和補水至總水量 ${total}ml，收斂焦糖甜韻避免過度萃取。`,
      },
      {
        name: '完成出杯',
        badgeText: '完成出杯 · 溫熱享用',
        start: 135,
        end: 165,
        waterFraction: 1,
        description: () =>
          '若尚有殘餘泡沫可提前移開濾杯，保留乾淨飽滿的木質尾韻。',
      },
    ],
  },
];

export const GEAR: GearItem[] = [
  {
    id: 'kettle',
    category: 'pour',
    eyebrow: 'RESERVE ATELIER · 限量手沖壺',
    shortCategory: '手沖壺',
    name: '典藏手沖銅壺',
    displayName: '典藏手沖銅壺 600ml',
    image: IMAGES.kettle,
    shortDesc: '極細鵝頸壺嘴，穩定垂直注水柱。',
    description:
      '以 304 不鏽鋼霧面黑塗層搭配古銅底座打造，6mm 極細鵝頸壺嘴能維持穩定垂直注水柱，輕鬆掌握悶蒸與分段萃取節奏。',
    materialSummary: '不鏽鋼 · 古銅',
    craftTitle: '工藝設計與控流手感',
    craftNote:
      '內部雷射點焊結合人體工學平衡握柄，即使滿水狀態亦能維持輕盈腕部支撐；壺蓋預留溫度計插孔，精準掌握每段萃取水溫。',
    craftBadge: '92°C 適配',
    pairedTitle: 'V60 手沖配方 · 02:30',
    pairedRatio: '1:16',
    pairedDesc: '前往手沖儀式引導，套用此銅壺專屬細水柱注水節奏。',
    specs: [
      { label: '材質', value: '304不鏽鋼·古銅' },
      { label: '壺嘴', value: '6mm極細鵝頸' },
      { label: '重量', value: '480g' },
      { label: '熱源', value: '直火·電磁爐' },
    ],
    variants: [
      { key: '600ml', label: '600ml 霧黑古銅', priceNtd: 2680, weight: '480g' },
      { key: '900ml', label: '900ml 霧黑古銅', priceNtd: 3180, weight: '590g' },
    ],
  },
  {
    id: 'dripper',
    category: 'pour',
    eyebrow: 'RESERVE ATELIER · 職人濾杯組',
    shortCategory: '濾杯組',
    name: 'V60 陶瓷濾杯組',
    displayName: 'V60 陶瓷濾杯組',
    image: IMAGES.dripper,
    shortDesc: '有田燒高溫陶瓷保留萃取溫度，帶出乾淨甜感。',
    description:
      '有田燒高溫陶瓷保留萃取溫度，內部螺旋肋骨設計讓空氣順暢排出，穩定帶出花果茶感與乾淨甜感。',
    materialSummary: '有田燒陶瓷 · 玻璃',
    craftTitle: '螺旋導流與保溫結構',
    craftNote:
      '60° 經典錐形角度搭配加厚瓷壁蓄熱，有效延長悶蒸階段的粉層釋氣與芳香物質萃取。',
    craftBadge: '60° 錐形角',
    pairedTitle: 'V60 單品手沖 · 02:30',
    pairedRatio: '1:16',
    pairedDesc: '搭配衣索比亞耶加雪菲日曬，完整呈現白桃與佛手柑層次。',
    specs: [
      { label: '材質', value: '有田燒陶瓷·玻璃' },
      { label: '結構', value: '60° 螺旋肋骨' },
      { label: '重量', value: '320g' },
      { label: '適用', value: 'V60 錐形濾紙' },
    ],
    variants: [
      { key: 'v01', label: '01 單人份 · 陶瓷白', priceNtd: 1180, weight: '320g' },
      { key: 'v02', label: '02 分享組 · 含玻璃壺', priceNtd: 1680, weight: '540g' },
    ],
  },
  {
    id: 'grinder',
    category: 'precision',
    eyebrow: 'RESERVE ATELIER · 精密磨豆機',
    shortCategory: '磨豆機',
    name: '職人手搖磨豆機',
    displayName: '職人手搖磨豆機',
    image: IMAGES.grinder,
    shortDesc: 'CNC 精密切削不鏽鋼錐刀，粒徑均勻少細粉。',
    description:
      'CNC 精密切削不鏽鋼錐刀搭配胡桃木握柄，38 階微調刻度確保粒徑均勻，大幅減少細粉與苦澀雜味。',
    materialSummary: '陽極鋁合金 · 胡桃木',
    craftTitle: '雙軸承穩定研磨核心',
    craftNote:
      '全金屬機身搭配雙培林定位中軸，讓每一次轉動皆順滑省力，從淺焙手沖到摩卡壺皆能精準切換。',
    craftBadge: '38 階微調',
    pairedTitle: '巴拿馬藝伎手沖 · 02:20',
    pairedRatio: '1:16',
    pairedDesc: '以中細研磨釋放純淨花香，搭配 V60 濾杯感受絲滑茶韻。',
    specs: [
      { label: '材質', value: '陽極鋁·胡桃木' },
      { label: '刀盤', value: '38mm 五軸錐刀' },
      { label: '重量', value: '610g' },
      { label: '刻度', value: '38 階細微刻度' },
    ],
    variants: [
      { key: 'std', label: '標準款 · 30g 粉倉', priceNtd: 3450, weight: '610g' },
      { key: 'ext', label: '加長款 · 45g 粉倉', priceNtd: 3980, weight: '720g' },
    ],
  },
  {
    id: 'scale',
    category: 'precision',
    eyebrow: 'RESERVE ATELIER · 計量電子秤',
    shortCategory: '電子秤',
    name: '極簡手沖電子秤',
    displayName: '極簡手沖電子秤',
    image: IMAGES.scale,
    shortDesc: '0.1g 高靈敏度感測器，內建自動計時與流速偵測。',
    description:
      '0.1g 高靈敏度感測器結合自動計時與流速偵測，防水霧面機身搭配溫潤白光 LED 顯示，精準掌握萃取比例。',
    materialSummary: '霧面 ABS · 矽膠墊',
    craftTitle: '零延遲響應與防燙隔熱',
    craftNote:
      '一體成型無縫面板具日常防潑水保護，附贈可拆式深灰矽膠隔熱墊，保護感測元件免於熱衝擊影響。',
    craftBadge: '0.1g 精度',
    pairedTitle: '曼特寧低溫手沖 · 02:45',
    pairedRatio: '1:14',
    pairedDesc: '透過每秒即時重量變化，穩健控制低溫分段注水節奏。',
    specs: [
      { label: '材質', value: '霧面 ABS · 矽膠墊' },
      { label: '精度', value: '0.1g 高精度' },
      { label: '重量', value: '295g' },
      { label: '充電', value: 'USB-C 快充' },
    ],
    variants: [
      { key: 'std', label: '標準版 · 霧面黑', priceNtd: 1980, weight: '295g' },
      { key: 'pro', label: 'PRO 版 · 含流速計', priceNtd: 2580, weight: '340g' },
    ],
  },
];

export const DEFAULT_BAG: BagEntry[] = [
  { gearId: 'kettle', variantKey: '600ml', quantity: 1 },
  { gearId: 'dripper', variantKey: 'v01', quantity: 1 },
];

export function formatNTD(value: number): string {
  return `NT$ ${value.toLocaleString('en-US')}`;
}

export function formatSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(safe / 60)).padStart(2, '0');
  const s = String(safe % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function getGearById(id: GearId): GearItem {
  return GEAR.find((g) => g.id === id) ?? GEAR[0];
}

export function getBeanById(id: BeanId): BeanProfile {
  return BEANS.find((b) => b.id === id) ?? BEANS[0];
}

export function getGearVariant(item: GearItem, variantKey: string): GearVariant {
  return item.variants.find((v) => v.key === variantKey) ?? item.variants[0];
}
