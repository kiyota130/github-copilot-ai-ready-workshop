import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { products } from './data/products';

/**
 * react-router-dom を用いたルーティング統合の回帰テスト。
 * react-router-dom の import 解決やルート定義が壊れると、
 * これらのテストが失敗してサービス起動エラーの再発を検知できる。
 */
describe('App のルーティング', () => {
  it('ルート "/" で商品一覧を表示する', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'おすすめのアウトドア用品' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(`${products.length} 件の商品`),
    ).toBeInTheDocument();
  });

  it('ルート "/product/:id" で商品詳細を表示する', () => {
    const product = products[0];

    render(
      <MemoryRouter initialEntries={[`/product/${product.id}`]}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: product.name }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: '← 商品一覧に戻る' }),
    ).toBeInTheDocument();
  });

  it('存在しない商品 ID では見つからないメッセージを表示する', () => {
    render(
      <MemoryRouter initialEntries={['/product/999999']}>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByText('商品が見つかりませんでした。'),
    ).toBeInTheDocument();
  });
});
