# WBS / ガントチャート Web アプリ

タスク概要・開始日・締切日・担当者を入力すると、ガントチャートに反映される WBS 管理アプリです。

## 技術スタック

| レイヤ | 技術 |
| --- | --- |
| フロントエンド | Angular 22 (standalone) + TypeScript + [ngx-gantt (`@worktile/gantt`)](https://github.com/worktile/ngx-gantt) |
| バックエンド | NestJS + TypeScript + Prisma 7 |
| DB | PostgreSQL |

```
WBS/
├── backend/    NestJS REST API (タスク CRUD)
└── frontend/   Angular SPA (入力フォーム + ガントチャート)
```

## 前提

- Node.js 20+
- PostgreSQL（ローカルで起動済み）

DB は `wbs` を使用します。未作成の場合:

```bash
createdb wbs
```

接続情報は [backend/.env](backend/.env) の `DATABASE_URL` で設定します（既定はローカル trust 認証）。

## セットアップ

### バックエンド

```bash
cd backend
npm install
npx prisma migrate dev      # スキーマ適用 + Prisma Client 生成
npm run start:dev           # http://localhost:3000
```

主なエンドポイント:

| メソッド | パス | 説明 |
| --- | --- | --- |
| `GET` | `/tasks` | タスク一覧 |
| `POST` | `/tasks` | タスク作成 `{ title, assignee, startDate, endDate, progress }` |
| `PATCH` | `/tasks/:id` | タスク更新 |
| `DELETE` | `/tasks/:id` | タスク削除 |

### フロントエンド

```bash
cd frontend
npm install
npm start                   # http://localhost:4200
```

ブラウザで http://localhost:4200 を開くと、フォームから登録したタスクが
ガントチャート・一覧テーブルに表示されます。

## データモデル (Task)

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `id` | uuid | 主キー |
| `title` | string | タスク概要 |
| `assignee` | string | 担当者 |
| `startDate` | datetime | 開始日 |
| `endDate` | datetime | 終了日（締切） |
| `progress` | int (0-100) | 進捗率 |

## スモークテスト（任意）

両サーバーを起動した状態で、ヘッドレスブラウザによる E2E スモークテストを実行できます。

```bash
cd frontend
node smoke-test.mjs
```
