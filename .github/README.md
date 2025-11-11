# Overview
- ECサイトのフロントエンド実装（のサンプル）です
- 本番環境で使用する場合は、バックエンドAPI、認証、決済などの実装が必要です

## 技術スタックなど
- React 18.3: UIライブラリ
- TypeScript 5.2
- Vite 5.3
- React Router 7.0: SPAルーティング
- Tailwind CSS 3.4




##  クイックスタート

```bash
# プロジェクトの作成
npm create vite@latest modern-ec-site -- --template react-ts
cd modern-ec-site

# 依存パッケージのインストール
npm install lucide-react
npm install -D tailwindcss postcss autoprefixer

# Tailwind CSSの初期化
npx tailwindcss init -p

# 開発サーバーの起動
npm run dev
```

ブラウザで `http://localhost:5173` にアクセス

##  ディレクトリ構造

```
modern-ec-site/
├── public/                # 静的ファイル
├── src/
│   ├── components/        # Reactコンポーネント
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── CategoryFilter.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── Cart.tsx
│   │   ├── ProductDetailModal.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── products.ts    # 商品データ
│   ├── types/
│   │   └── index.ts       # 型定義
│   ├── App.tsx            # メインアプリ
│   ├── App.css            # カスタムCSS
│   ├── main.tsx           # エントリーポイント
│   └── index.css          # グローバルCSS
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── .eslintrc.cjs
```

##  実装機能

- ✅ 商品一覧表示
- ✅ カテゴリフィルタリング
- ✅ ショッピングカート（追加/削除/数量変更）
- ✅ お気に入り機能
- ✅ 商品詳細モーダル
- ✅ レスポンシブデザイン
- ✅ カート合計金額の自動計算
- ✅ モバイルメニュー



##  利用可能なスクリプト

```bash
# 開発サーバーの起動
npm run dev

# 本番用ビルド
npm run build

# ビルドのプレビュー
npm run preview

# ESLintでコードチェック
npm run lint
```



##  開発のポイント

### コンポーネント設計
- 単一責任の原則に基づいた小さなコンポーネント
- TypeScriptによる型安全性
- Props型定義による明確なインターフェース

### 状態管理
- React Hooksによる効率的な管理
- useMemoによるパフォーマンス最適化
- 派生データのメモ化

### スタイリング
- Tailwind CSSのユーティリティファースト
- カスタムCSSは最小限
- レスポンシブブレークポイント: sm, md, lg

##  今後の拡張案

- [ ] 商品検索機能
- [ ] ソート機能（価格順、新着順）
- [ ] ページネーション/無限スクロール
- [ ] ユーザー認証
- [ ] レビュー・評価システム
- [ ] 決済機能（Stripe等）
- [ ] バックエンドAPI連携
- [ ] 商品画像ギャラリー
- [ ] お気に入りの永続化



---

**注意**: これはフロントエンドのサンプル実装です。本番環境で使用する場合は、バックエンドAPI、認証、決済などの実装が必要です。