export interface SocialLink {
  label: string;
  href: string;
}

export const SITE = {
  brand: 'FUKUMIMI.APP',
  title: 'fukumimi.app — 暮らしに馴染む、小さな道具を。',
  description:
    '旅の計画や毎日の買い物など、身近な手間をそっと軽くするWebアプリを個人で設計・運用しています。',
  heroHeadingLines: ['暮らしに馴染む、', '小さな道具を。'] as const,
  heroSubcopy:
    '旅の計画や毎日の買い物など、身近な手間をそっと軽くするWebアプリを個人で設計・運用しています。',
  url: 'https://fukumimi.app',
  locale: 'ja_JP',
  copyrightYear: 2026,
  /**
   * 外部リンク設定（URLが空文字の項目はフッター・ヘッダーに自動非表示になります）
   * X や note、お問い合わせ先を公開したらここにURLを追加してください。
   */
  links: {
    github: 'https://github.com/mkcreate1216-dotcom',
    x: '',
    note: '',
    contact: '',
  },
} as const;

/** URLが安全に設定されている外部リンクのみ返す */
export function getActiveSocialLinks(): SocialLink[] {
  const candidates: Array<{ label: string; href: string }> = [
    { label: 'GitHub', href: SITE.links.github },
    { label: 'X', href: SITE.links.x },
    { label: 'note', href: SITE.links.note },
    { label: 'Contact', href: SITE.links.contact },
  ];
  return candidates.filter((item) => /^https?:\/\/|^mailto:/i.test(item.href));
}
