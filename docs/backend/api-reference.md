# API リファレンス

このドキュメントでは、バックエンド API の詳細について説明します。

## ベース URL

- **開発環境**: `http://localhost:3000`
- **本番環境**: API デプロイ後に生成される AWS API Gateway の URL（`https://xxxxxxxxxx.execute-api.ap-northeast-1.amazonaws.com`）

## 技術仕様

- **フレームワーク**: Hono.js
- **実行環境**: AWS Lambda + API Gateway
- **データストア**: Amazon DynamoDB

## エンドポイント

### ヘルスチェック

```
GET /
```

サーバーの稼働状態を確認するためのエンドポイントです。

**レスポンス例**:

```json
{
  "message": "Training User API is running!"
}
```

### ユーザー一覧取得

```
GET /users
```

システムに登録されているすべてのユーザーを取得します。

**レスポンスの型定義**:

```typescript
type User = {
  userId: string; // ユーザーID（UUID形式）
  name: string; // ユーザー名
  email: string; // メールアドレス
  createdAt: string; // 作成日時（ISO 8601形式）
};
```

**レスポンス例**:

```json
[
  {
    "userId": "c8e4a48a-6b2c-4a3d-9d7a-1b5e5f3c5b8b",
    "name": "山田 太郎",
    "email": "taro.yamada@example.com",
    "createdAt": "2025-05-29T13:30:00Z"
  },
  {
    "userId": "7f6e5d4c-3b2a-1098-7654-321098765432",
    "name": "佐藤 花子",
    "email": "hanako.sato@example.com",
    "createdAt": "2025-05-29T14:15:00Z"
  }
]
```

**ステータスコード**:

- `200 OK`: リクエスト成功
- `500 Internal Server Error`: サーバー内部エラー

## エラーレスポンス

API がエラーを返す場合、以下の形式でレスポンスが返されます：

```json
{
  "error": "エラーメッセージ"
}
```

**エラーハンドリング**:

バックエンドアプリケーションでは、Hono.js の `onError` ミドルウェアを使用して統一的なエラーハンドリングを実装しています。開発環境では Youch を使用して詳細なエラー情報が表示されますが、本番環境ではセキュリティ上の理由から簡略化されたエラーメッセージのみが返されます。

## CORS 対応

この API は CORS（Cross-Origin Resource Sharing）に対応しています：

- **開発環境**: すべてのオリジンからのリクエストを許可（`app.use("*", cors())`）
- **本番環境**: API Gateway 側で CORS 設定が適用されています

## データストア

ユーザーデータは DynamoDB に保存されています。テーブル構造は以下の通りです：

**テーブル名**: `users-table`

**キースキーマ**:

- パーティションキー: `userId` (String)

**キャパシティモード**:

- オンデマンド (PAY_PER_REQUEST): リクエスト量に応じて自動的にスケールします
