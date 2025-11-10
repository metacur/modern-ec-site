// ============================================
// 商品グリッドコンポーネント
// 商品カードを複数並べて表示
// ============================================

import React from 'react';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  favorites: number[];
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (productId: number) => void;
  onProductClick: (product: Product) => void;
}

/**
 * 商品グリッド
 * レスポンシブなグリッドレイアウトで商品を表示
 */
const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  favorites,
  onAddToCart,
  onToggleFavorite,
  onProductClick
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
          onProductClick={onProductClick}
        />
      ))}
    </div>
  );
};

export default ProductGrid;