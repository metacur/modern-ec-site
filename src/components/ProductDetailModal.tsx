// ============================================
// 商品詳細モーダルコンポーネント
// 商品の詳細情報を表示するモーダルウィンドウ
// ============================================

import React from 'react';
import { X } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

/**
 * 商品詳細モーダル
 * 商品の大きな画像、詳細情報、カラーバリエーションを表示
 */
const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart
}) => {
  if (!product) return null;

  // カートに追加してモーダルを閉じる
  const handleAddToCart = () => {
    onAddToCart(product);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* 背景オーバーレイ */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* モーダルコンテンツ */}
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl">
          {/* 閉じるボタン */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 hover:bg-gray-100 transition shadow-md"
            aria-label="閉じる"
          >
            <X size={24} />
          </button>

          {/* グリッドレイアウト */}
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* 商品画像 */}
            <div>
              <img
                src={product.image}
                alt={product.name}
                className="w-full rounded-lg shadow-md"
              />
            </div>

            {/* 商品情報 */}
            <div className="space-y-6">
              {/* カテゴリと商品名 */}
              <div>
                <p className="text-sm text-gray-500 mb-2 uppercase tracking-wide">
                  {product.category}
                </p>
                <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
                <p className="text-2xl font-bold">
                  ¥{product.price.toLocaleString()}
                </p>
              </div>

              {/* 商品説明 */}
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>

              {/* カラーバリエーション */}
              <div>
                <p className="font-medium mb-3">カラー</p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className="px-4 py-2 border rounded-full hover:border-black transition-all hover:shadow-md"
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* 商品詳細情報 */}
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between py-2 border-b">
                  <span>配送</span>
                  <span className="font-medium">全国一律 500円</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span>お届け日</span>
                  <span className="font-medium">2-3営業日</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span>返品・交換</span>
                  <span className="font-medium">購入後30日以内</span>
                </div>
              </div>

              {/* カートに追加ボタン */}
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition-all hover:shadow-lg transform hover:-translate-y-0.5"
              >
                カートに追加
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;