---
title: "たびろーむでログイン不要の旅程共有を Cloudflare D1 で組んだ話"
date: "2026-12-12"
tag: "Tech"
readTime: "4 MIN READ"
source: "site"
summary: "普段はLocalStorageだけで完結させつつ、URL共有の瞬間だけCloudflare D1へスナップショット保存する構成について。"
---

## 01 — 使うハードルをゼロにするデータ設計

旅行の計画を立てようとアプリを開いたとき、最初に会員登録やログインを求められると、それだけで同行者に勧めづらくなります。[たびろーむ](https://tabirome.com) では**「開いたらすぐスポットを追加できる」**体験を守るため、普段の編集データはすべてブラウザの LocalStorage に保存しています。

ただ、LocalStorage だけだと「作った旅程をLINEで友達に送る」ことができません。そこで、共有ボタンを押した瞬間だけ Cloudflare Workers 経由で D1（SQLite）へスナップショットを保存し、短い共有URLを発行するハイブリッド構成にしました。

## 02 — Astro + Cloudflare Workers + D1 の相性

フロントエンドは Astro と Tailwind CSS で静的に配信し、共有APIやアクセス解析といった動的なエンドポイントだけを Cloudflare Workers で処理しています。サーバー管理が一切なく、日本のエッジから低遅延で応答してくれるため、旅先の移動中でもストレスなく開けます。

```text
Edit locally (LocalStorage · 0ms)
  └─ Click "Share" ─▶ Worker API ─▶ Cloudflare D1 (Snapshot)
                                      └─▶ Short URL for LINE / Friends
```

- **宿泊地の自動引き継ぎ**：1日目の宿泊地を登録すると、翌日の出発地点に自動で反映される小さな気配りを入れています。
- **地図アプリへのワンクリック連携**：Google Maps と Apple Maps をヘッダーから切り替え、1日分のまとめルートや区間ルートを即座に開けるようにしました。

## 03 — 作ってみて感じたこと

最初から完璧な認証やリアルタイム同期を作るより、「普段はローカル、共有するときだけクラウド」という割り切りは個人開発と非常に相性が良いと感じました。インフラコストもほぼゼロに収まり、機能改善に集中できています。
