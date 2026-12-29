import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const safeHttpUrl = z
  .string()
  .url()
  .refine((value) => /^https?:\/\//i.test(value), {
    message: 'URL must use http:// or https://',
  });

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    /** 記事タイトル */
    title: z.string().min(1),
    /** 公開日 (YYYY-MM-DD) */
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD format'),
    /** 記事カテゴリタグ */
    tag: z.enum(['Experiment', 'Build Log', 'Tech', 'Essay']),
    /** 読了目安 (例: '4 MIN READ') */
    readTime: z.string().default('3 MIN READ'),
    /** 一覧・OGP用の要約 */
    summary: z.string().min(1),
    /**
     * 媒体種別:
     * - 'site': fukumimi.app 固有の記事
     * - 'note': note ミラー記事または note 外部リンク記事
     */
    source: z.enum(['site', 'note']).default('site'),
    /**
     * 全文ミラー時の原本 note URL。
     * 指定すると <link rel="canonical"> と「note でも公開中」バナーを自動出力します。
     */
    noteUrl: safeHttpUrl.optional(),
    /**
     * 外部リンク専用記事の URL（本文は note 側で読ませたい場合）。
     * 指定すると一覧から直接別タブで開きます。
     */
    externalUrl: safeHttpUrl.optional(),
    /** 下書きフラグ（true の場合は本番ビルドに含めません） */
    draft: z.boolean().default(false),
  }),
});

export const collections = { journal };
