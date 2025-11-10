// ============================================
// ヒーローセクションコンポーネント
// トップページのメインビジュアルとCTA
// ============================================

import React from 'react';

/**
 * ヒーローセクション
 * 大きな画像とテキストでユーザーの注目を集める
 */
const Hero: React.FC = () => {
  return (
    <div className="mb-12 relative h-96 rounded-2xl overflow-hidden shadow-lg">
      {/* 背景画像 */}
      <img
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop"
        alt="2025 Spring Collection"
        className="w-full h-full object-cover"
      />
      
      {/* グラデーションオーバーレイ */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
        <div className="text-white px-8 md:px-12 max-w-xl">
          {/* メインコピー */}
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            2025 Spring Collection
          </h2>
          
          {/* サブコピー */}
          <p className="text-lg md:text-xl mb-6 font-light">
            シンプルで洗練されたデザイン
          </p>
          
          {/* CTAボタン */}
          <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition-all hover:shadow-lg transform hover:-translate-y-0.5">
            コレクションを見る
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;