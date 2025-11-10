// ============================================
// フッターコンポーネント
// サイトのフッター情報とリンク集
// ============================================

import React from 'react';

/**
 * フッター
 * 会社情報、リンク集、コピーライトを表示
 */
const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* リンクグリッド */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* ショッピングガイド */}
          <div>
            <h3 className="font-bold mb-4 text-lg">ショッピングガイド</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  ご利用ガイド
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  配送について
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  返品・交換
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  お支払い方法
                </a>
              </li>
            </ul>
          </div>

          {/* サポート */}
          <div>
            <h3 className="font-bold mb-4 text-lg">サポート</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  よくある質問
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  お問い合わせ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  サイズガイド
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  店舗情報
                </a>
              </li>
            </ul>
          </div>

          {/* 会社情報 */}
          <div>
            <h3 className="font-bold mb-4 text-lg">会社情報</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  会社概要
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  採用情報
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  プライバシーポリシー
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  利用規約
                </a>
              </li>
            </ul>
          </div>

          {/* SNS・フォロー */}
          <div>
            <h3 className="font-bold mb-4 text-lg">フォロー</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  LINE公式アカウント
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  メールマガジン
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* コピーライト */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© 2025 EC sample. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;