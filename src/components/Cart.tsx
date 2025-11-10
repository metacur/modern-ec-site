// ============================================
// カートコンポーネント
// ショッピングカートのサイドバー
// ============================================

import React from 'react';
import { X, ShoppingCart } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onRemoveItem: (productId: number) => void;
}

/**
 * カートサイドバー
 * カート内商品の表示と数量変更、削除機能
 */
const Cart: React.FC<CartProps> = ({
  isOpen,
  cartItems,
  onClose,
  onUpdateQuantity,
  onRemoveItem
}) => {
  // カート合計金額を計算
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* 背景オーバーレイ */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* カートサイドバー */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* カートヘッダー */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-bold">ショッピングカート</h2>
            <button
              onClick={onClose}
              className="hover:bg-gray-100 p-2 rounded-full transition"
              aria-label="カートを閉じる"
            >
              <X size={24} />
            </button>
          </div>

          {/* カート内容 */}
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              // カートが空の場合
              <div className="text-center py-12">
                <ShoppingCart size={48} className="mx-auto mb-4 text-gray-300" />
                <p className="text-gray-500">カートは空です</p>
              </div>
            ) : (
              // カート内商品リスト
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b pb-4">
                    {/* 商品画像 */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-cover rounded"
                    />

                    {/* 商品情報 */}
                    <div className="flex-1">
                      <h3 className="font-medium text-sm mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        ¥{item.price.toLocaleString()}
                      </p>

                      {/* 数量変更ボタン */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 border rounded flex items-center justify-center hover:bg-gray-100 transition"
                          aria-label="数量を減らす"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 border rounded flex items-center justify-center hover:bg-gray-100 transition"
                          aria-label="数量を増やす"
                        >
                          +
                        </button>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="ml-auto text-sm text-red-600 hover:text-red-700 transition"
                        >
                          削除
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* カート合計とチェックアウト */}
          {cartItems.length > 0 && (
            <div className="border-t p-6 space-y-4 bg-gray-50">
              <div className="flex justify-between text-lg font-bold">
                <span>合計</span>
                <span>¥{cartTotal.toLocaleString()}</span>
              </div>
              <button className="w-full bg-black text-white py-4 rounded-full font-medium hover:bg-gray-800 transition-all hover:shadow-lg transform hover:-translate-y-0.5">
                レジに進む
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;