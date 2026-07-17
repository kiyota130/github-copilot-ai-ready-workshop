# ADR-0001: react-router-dom の追加

- ステータス: 採用
- 日付: 2026-07-17

## 背景
商品カードから商品詳細ページ（/product/:id）へのクライアントサイドルーティングが必要。

## 決定
`react-router-dom` v7（BrowserRouter）を追加し、`/` と `/product/:id` の 2 ルートを定義する。

## 理由
- SPA のまま URL と画面状態を同期でき、拡張時の保守コストを下げられる。
- React 18 / Node 20+ と互換で、Vite SPA 構成にそのまま導入できる。

## 却下した代替案
- 自前の URL パース: 保守コストが高い
- Next.js 等 SSR フレームワーク: Vite SPA 構成を維持するため過剰

## 影響
- バンドルサイズ増: ルーティング機能分が追加される
- peerDependencies: react >=18（既存互換）
