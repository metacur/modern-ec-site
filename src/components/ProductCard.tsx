// ============================================
// 商品カードコンポーネント
// 個別の商品情報を表示
// ============================================

import React from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (productId: number) => void;
  onProductClick: (product: Product) => void;
}

/**
 * 商品カード
 * 商品の画像、情報、アクションボタンを表示
 */
const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFavorite,
  onAddToCart,
  onToggleFavorite,
  onProductClick
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
      {/* 商品画像エリア */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onClick={() => onProductClick(product)}
        />
        
        {/* お気に入りボタン */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all hover:scale-110"
          aria-label={isFavorite ? 'お気に入りから削除' : 'お気に入りに追加'}
        >
          <Heart
            size={18}
            className={`transition-colors ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
            }`}
          />
        </button>
      </div>

      {/* 商品情報エリア */}
      <div className="p-4">
        {/* カテゴリ */}
        <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">
          {product.category}
        </p>
        
        {/* 商品名 */}
        <h3 className="font-medium text-sm mb-2 line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>
        
        {/* 商品説明 */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-1">
          {product.description}
        </p>
        
        {/* 価格とカートボタン */}
        <div className="flex items-center justify-between">
          <p className="font-bold text-lg">
            ¥{product.price.toLocaleString()}
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all hover:shadow-md transform hover:-translate-y-0.5"
          >
            カートへ
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;