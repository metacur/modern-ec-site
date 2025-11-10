// ============================================
// 型定義ファイル
// アプリケーション全体で使用する型を定義
// ============================================

/**
 * 商品の型定義
 */
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  colors: string[];
}

/**
 * カートアイテムの型定義
 * 商品情報に加えて数量を持つ
 */
export interface CartItem extends Product {
  quantity: number;
}

/**
 * カテゴリの型定義
 */
export interface Category {
  id: string;
  name: string;
  icon: string;
}