// ============================================
// ヘッダーコンポーネント
// サイトのナビゲーションとカートアイコンを表示
// ============================================

import React from 'react';
import { ShoppingCart, Search, Menu, X, User } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  isMenuOpen: boolean;
  onMenuToggle: () => void;
  onCartClick: () => void;
}

/**
 * ヘッダーコンポーネント
 * レスポンシブ対応のナビゲーションバー
 */
const Header: React.FC<HeaderProps> = ({
  cartCount,
  isMenuOpen,
  onMenuToggle,
  onCartClick
}) => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* ロゴとモバイルメニューボタン */}
          <div className="flex items-center">
            <button
              className="md:hidden mr-4"
              onClick={onMenuToggle}
              aria-label="メニュー"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 className="text-2xl font-bold tracking-tight">EC sample</h1>
          </div>

          {/* デスクトップナビゲーション */}
          <nav className="hidden md:flex space-x-8">
            <a 
              href="#" 
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              新着
            </a>
            <a 
              href="#" 
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              特集
            </a>
            <a 
              href="#" 
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              セール
            </a>
            <a 
              href="#" 
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              ブランド
            </a>
          </nav>

          {/* アクションボタン群 */}
          <div className="flex items-center space-x-4">
            <button 
              className="text-gray-700 hover:text-gray-900 transition-colors"
              aria-label="検索"
            >
              <Search size={20} />
            </button>
            <button 
              className="text-gray-700 hover:text-gray-900 transition-colors"
              aria-label="アカウント"
            >
              <User size={20} />
            </button>
            <button
              className="relative text-gray-700 hover:text-gray-900 transition-colors"
              onClick={onCartClick}
              aria-label="ショッピングカート"
            >
              <ShoppingCart size={20} />
              {/* カート内商品数バッジ */}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* モバイルメニュー */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <nav className="px-4 py-4 space-y-2">
            <a 
              href="#" 
              className="block py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              新着
            </a>
            <a 
              href="#" 
              className="block py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              特集
            </a>
            <a 
              href="#" 
              className="block py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              セール
            </a>
            <a 
              href="#" 
              className="block py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              ブランド
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;