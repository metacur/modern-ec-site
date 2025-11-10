// ============================================
// Tailwind CSS設定ファイル
// カスタムテーマやプラグインの設定
// ============================================

/** @type {import('tailwindcss').Config} */
export default {
  // スキャン対象のファイル
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  // テーマのカスタマイズ
  theme: {
    extend: {
      // カスタムカラーの追加（必要に応じて）
      colors: {
        // 'primary': '#000000',
        // 'secondary': '#ffffff',
      },
      
      // カスタムフォントファミリー
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      
      // カスタムアニメーション
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      
      // カスタムシャドウ
      boxShadow: {
        'card': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 8px 16px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  
  // プラグイン（必要に応じて追加）
  plugins: [],
}