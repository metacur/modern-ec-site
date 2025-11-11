// ============================================
// メインアプリケーションコンポーネント
// 全体の状態管理とコンポーネントの統合
// ============================================

import { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import ProductDetailModal from './components/ProductDetailModal';
import Footer from './components/Footer';
import { products, categories } from './data/products';
import { Product, CartItem } from './types';
import './App.css';

/**
 * メインアプリケーション
 * ECサイトの全体的な状態とロジックを管理
 */
function App() {
  // ============================================
  // 状態管理
  // ============================================
  
  // カート内商品
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // 選択中のカテゴリ
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // モバイルメニューの開閉状態
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  
  // カートサイドバーの開閉状態
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  
  // 検索キーワード（将来の機能拡張用）
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [searchQuery, _setSearchQuery] = useState<string>('');
  
  // お気に入り商品のID配列
  const [favorites, setFavorites] = useState<number[]>([]);
  
  // 選択中の商品（詳細表示用）
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // ============================================
  // イベントハンドラー
  // ============================================

  /**
   * カートに商品を追加
   * 既に存在する場合は数量を増やす
   */
  const addToCart = (product: Product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    
    if (existingItem) {
      // 既にカートにある場合は数量を増やす
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      // 新規追加
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    
    // カートを開く
    setIsCartOpen(true);
  };

  /**
   * カートから商品を削除
   */
  const removeFromCart = (productId: number) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  /**
   * カート内商品の数量を変更
   * 数量が0になった場合は削除
   */
  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  /**
   * お気に入りのトグル
   */
  const toggleFavorite = (productId: number) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter((id) => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  // ============================================
  // 派生データの計算（メモ化）
  // ============================================

  /**
   * フィルタリングされた商品リスト
   * カテゴリと検索キーワードで絞り込み
   */
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  /**
   * カート内の合計商品数
   */
  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  // ============================================
  // レンダリング
  // ============================================

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ヘッダー */}
      <Header
        cartCount={cartCount}
        isMenuOpen={isMenuOpen}
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
      />

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ヒーローセクション */}
        <Hero />

        {/* カテゴリフィルター */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* 商品グリッド */}
        <ProductGrid
          products={filteredProducts}
          favorites={favorites}
          onAddToCart={addToCart}
          onToggleFavorite={toggleFavorite}
          onProductClick={setSelectedProduct}
        />
      </main>

      {/* カートサイドバー */}
      <Cart
        isOpen={isCartOpen}
        cartItems={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
      />

      {/* 商品詳細モーダル */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      {/* フッター */}
      <Footer />
    </div>
  );
}

export default App;