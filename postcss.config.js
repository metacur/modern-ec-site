// ============================================
// PostCSS設定ファイル
// Tailwind CSSとAutoprefixerの設定
// ============================================

export default {
  plugins: {
    // Tailwind CSSの処理
    tailwindcss: {},
    
    // ベンダープレフィックスを自動付与
    // ブラウザの互換性を確保
    autoprefixer: {},
  },
}