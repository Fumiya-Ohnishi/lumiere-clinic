import type { PricePlan } from './types'

export const pricePlans: PricePlan[] = [
  {
    id: 'lift',
    category: 'リフトアップ',
    items: [
      { name: 'HIFU 顔全体', price: '¥88,000〜', note: '照射数・部位による' },
      { name: 'HIFU 首・デコルテ', price: '¥44,000〜' },
      { name: 'スレッドリフト 1本', price: '¥22,000〜' },
    ],
  },
  {
    id: 'injection',
    category: '注射・注入',
    items: [
      { name: 'ヒアルロン酸注入 1cc', price: '¥55,000〜', note: '部位による' },
      { name: 'ボツリヌストキシン 1部位', price: '¥33,000〜' },
      { name: '水光注射（ポテンツァ）', price: '¥66,000〜' },
    ],
  },
  {
    id: 'laser',
    category: 'レーザー・光治療',
    items: [
      { name: 'フォトフェイシャル 顔全体', price: '¥22,000〜' },
      { name: 'ピコレーザー シミ1個', price: '¥11,000〜', note: '大きさによる' },
      { name: 'ピコトーニング 顔全体', price: '¥33,000〜' },
    ],
  },
  {
    id: 'skin',
    category: 'スキンケア',
    items: [
      { name: 'ダーマペン 顔全体', price: '¥33,000〜' },
      { name: 'ケミカルピーリング', price: '¥16,500〜' },
      { name: 'プレミアムフェイシャル', price: '¥22,000〜' },
    ],
  },
]
