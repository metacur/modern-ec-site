// ============================================
// カテゴリフィルターコンポーネント
// 商品カテゴリの絞り込み機能
// ============================================

import React from 'react';
import { Category } from '../types';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

/**
 * カテゴリフィルター
 * ユーザーが商品カテゴリを選択できる横スクロール可能なボタン群
 */
const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange
}) => {
  return (
    <div className="mb-8">
      <div className="flex items-center space-x-2 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`
              px-6 py-3 rounded-full whitespace-nowrap font-medium transition-all
              ${
                selectedCategory === category.id
                  ? 'bg-black text-white shadow-md scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100 hover:shadow'
              }
            `}
            aria-pressed={selectedCategory === category.id}
          >
            {/* カテゴリアイコン */}
            <span className="mr-2" role="img" aria-label={category.name}>
              {category.icon}
            </span>
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;