// ============================================
// メインエントリーポイント
// Reactアプリケーションの起動ファイル
// ============================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

/**
 * Reactアプリケーションをルート要素にマウント
 * StrictModeで開発時の潜在的な問題を検出
 */
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);