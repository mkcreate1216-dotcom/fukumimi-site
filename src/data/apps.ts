export type ArtworkKind = 'tabirome' | 'zankago' | 'generic';

export interface AppItem {
  /** 一意なID（URLやアートワーク判別に使用） */
  id: string;
  /** 日本語アプリ名（メイン表示） */
  name: string;
  /** 英語表記（サブ表示） */
  en: string;
  /** カテゴリ表示 */
  category: string;
  /** 公開年 */
  year: string;
  /** 表示用ドメイン */
  domain: string;
  /** 起動URL（https://...） */
  url: string;
  /** 主な技術スタック */
  stack: string;
  /** 公開ステータス表示 */
  status: 'LIVE' | 'BETA';
  /** 1〜2行の説明文 */
  short: string;
  /**
   * 任意のスクリーンショット画像パス（例: '/images/apps/newapp.webp'）
   * 未指定の場合は内蔵のミニマルSVGアートワークを自動表示します。
   */
  image?: string;
  /** 内蔵アートワーク種別（image未指定時に使用） */
  artwork?: ArtworkKind;
}

/**
 * 公開アプリ一覧
 * 新しいアプリを追加するときは、この配列に1オブジェクト追記して push するだけで
 * 3Dカルーセルの円環配置・切替タブ・詳細表示がすべて自動更新されます。
 */
export const APPS: AppItem[] = [
  {
    id: 'tabirome',
    name: 'たびろーむ',
    en: 'TabiRome',
    category: 'TRAVEL / TIMELINE',
    year: '2026',
    domain: 'tabirome.com',
    url: 'https://tabirome.com',
    stack: 'Astro · Tailwind · Cloudflare D1',
    status: 'LIVE',
    short:
      '道草を楽しむ、気ままな旅のタイムライン。スポット登録からGoogle/Appleマップのルート案内・LINE共有までログイン不要で完結します。',
    artwork: 'tabirome',
  },
  {
    id: 'zankago',
    name: '残カゴ',
    en: 'Zankago',
    category: 'DAILY / BUDGET',
    year: '2026',
    domain: 'zankago.fukumimi.app',
    url: 'https://zankago.fukumimi.app',
    stack: 'TypeScript · Cloudflare Workers',
    status: 'LIVE',
    short:
      '残り予算を視界に保ちながら買い物リストを組み立てるWebアプリ。カゴに入れる前に残高がひと目でわかり、買いすぎを自然に防ぎます。',
    artwork: 'zankago',
  },
];
