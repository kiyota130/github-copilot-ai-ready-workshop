# ADR: react-router-dom の追加

## ステータス
採用

## コンテキスト
商品カードから商品詳細ページ（/product/:id）へのクライアントサイドルーティングが必要。

## 決定
`react-router-dom` v7 を追加。React 18 + Node 20 互換。

## 却下した代替案
- 自前の URL パース: 保守コストが高い
- Next.js 等 SSR フレームワーク: Vite SPA 構成を維持するため過剰

## 影響
- バンドルサイズ: 約 +15KB (gzipped)
- peerDependencies: react >=18（既存互換）
