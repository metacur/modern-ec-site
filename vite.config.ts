// ============================================
// Vite設定ファイル
// 開発サーバーとビルドの設定
// ============================================

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite設定
 * React用のプラグインを使用し、開発サーバーとビルドを最適化
 */
export default defineConfig({
  plugins: [react()],

  base: '/modern-ec-site/',
  
  // 開発サーバーの設定
  server: {
    port: 5173,                    // 開発サーバーのポート番号
    open: true,                    // ブラウザを自動で開く
  },
  
  // ビルド設定
  build: {
    outDir: 'dist',                // ビルド出力先ディレクトリ
    sourcemap: true,               // ソースマップを生成（デバッグ用）
    rollupOptions: {
      output: {
        manualChunks: {
          // ベンダーコードを分離してキャッシュを最適化
          'react-vendor': ['react', 'react-dom'],
          'lucide': ['lucide-react']
        }
      }
    }
  }
});