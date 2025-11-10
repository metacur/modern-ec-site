// ============================================
// 商品データとカテゴリデータ
// ============================================

import { Product, Category } from '../types';

/**
 * 商品データ一覧
 * 実際のECサイトではAPIから取得する想定
 */
export const products: Product[] = [
  {
    id: 1,
    name: 'オーガニックコットンTシャツ',
    price: 2990,
    category: 'トップス',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
    description: '肌触りの良いオーガニックコットン100%。着心地抜群で毎日着たくなる一枚。',
    colors: ['ホワイト', 'ブラック', 'グレー']
  },
  {
    id: 2,
    name: 'リネンブレンドシャツ',
    price: 4990,
    category: 'トップス',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop',
    description: '涼しげなリネン混紡素材。春夏シーズンに最適な一枚。',
    colors: ['ベージュ', 'ネイビー', 'ホワイト']
  },
  {
    id: 3,
    name: 'テーパードパンツ',
    price: 5990,
    category: 'ボトムス',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop',
    description: 'きれいなシルエットのテーパードパンツ。オフィスからカジュアルまで。',
    colors: ['ブラック', 'グレー', 'ネイビー']
  },
  {
    id: 4,
    name: 'デニムワイドパンツ',
    price: 6990,
    category: 'ボトムス',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop',
    description: 'ゆったりシルエットのデニム。リラックスした着心地。',
    colors: ['インディゴ', 'ブルー', 'ブラック']
  },
  {
    id: 5,
    name: 'ニットカーディガン',
    price: 7990,
    category: 'アウター',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop',
    description: '柔らかな肌触りのニット。重ね着にも単品でも活躍。',
    colors: ['ベージュ', 'グレー', 'ブラウン']
  },
  {
    id: 6,
    name: 'マウンテンパーカー',
    price: 12990,
    category: 'アウター',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
    description: '防水・防風機能付き。アウトドアからタウンユースまで。',
    colors: ['カーキ', 'ネイビー', 'ブラック']
  },
  {
    id: 7,
    name: 'レザートートバッグ',
    price: 8990,
    category: 'バッグ',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=500&fit=crop',
    description: '本革を使用した上質なバッグ。ビジネスシーンにも最適。',
    colors: ['ブラック', 'ブラウン', 'キャメル']
  },
  {
    id: 8,
    name: 'キャンバスバックパック',
    price: 4990,
    category: 'バッグ',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop',
    description: '丈夫なキャンバス地。デイリーユースに最適なサイズ感。',
    colors: ['ベージュ', 'ネイビー', 'オリーブ']
  },
  {
    id: 9,
    name: 'レザースニーカー',
    price: 9990,
    category: 'シューズ',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop',
    description: 'シンプルで履きやすい。どんなスタイルにも合わせやすい定番アイテム。',
    colors: ['ホワイト', 'ブラック', 'グレー']
  },
  {
    id: 10,
    name: 'スエードローファー',
    price: 11990,
    category: 'シューズ',
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400&h=500&fit=crop',
    description: '上品なスエード素材。きれいめスタイルに最適。',
    colors: ['ブラウン', 'ネイビー', 'ブラック']
  },
  {
    id: 11,
    name: 'コットンソックス 3足セット',
    price: 1290,
    category: 'アクセサリー',
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=400&h=500&fit=crop',
    description: '通気性の良いコットン素材。デイリーに使える3足セット。',
    colors: ['ホワイト', 'グレー', 'ブラック']
  },
  {
    id: 12,
    name: 'ウールマフラー',
    price: 3990,
    category: 'アクセサリー',
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400&h=500&fit=crop',
    description: '柔らかなウール100%。秋冬の必須アイテム。',
    colors: ['グレー', 'ベージュ', 'ネイビー']
  }
];

/**
 * カテゴリ一覧
 */
export const categories: Category[] = [
  { id: 'all', name: 'すべて', icon: '🏷️' },
  { id: 'トップス', name: 'トップス', icon: '👕' },
  { id: 'ボトムス', name: 'ボトムス', icon: '👖' },
  { id: 'アウター', name: 'アウター', icon: '🧥' },
  { id: 'バッグ', name: 'バッグ', icon: '👜' },
  { id: 'シューズ', name: 'シューズ', icon: '👟' },
  { id: 'アクセサリー', name: 'アクセサリー', icon: '🧤' }
];