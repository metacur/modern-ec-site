// ============================================
// ESLint設定ファイル
// コード品質とスタイルのチェックルール
// ============================================

module.exports = {
  root: true,
  env: { 
    browser: true,          // ブラウザ環境
    es2020: true            // ES2020の機能を使用
  },
  
  // 使用するパーサー（TypeScript対応）
  parser: '@typescript-eslint/parser',
  
  // パーサーオプション
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true             // JSXを使用
    }
  },
  
  // 拡張する設定
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  
  // 無視するパターン
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  
  // 使用するプラグイン
  plugins: ['react-refresh'],
  
  // カスタムルール
  rules: {
    // React Refreshの警告（開発時のHMR用）
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    
    // TypeScriptの未使用変数警告
    '@typescript-eslint/no-unused-vars': ['warn', { 
      argsIgnorePattern: '^_',        // _で始まる引数は無視
      varsIgnorePattern: '^_'          // _で始まる変数は無視
    }],
    
    // console.logの警告（本番環境では削除推奨）
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
}