# バックエンド (Hono + AWS Lambda + DynamoDB)

このディレクトリには、Honoフレームワークを使用したバックエンドAPIの実装が含まれています。AWS Lambdaで動作し、DynamoDBをデータベースとして使用します。

## 機能

- ユーザー一覧を取得するAPI
- ローカル開発環境でのDynamoDB Local対応
- AWS Lambda対応のビルド設定

## 開発環境のセットアップ

### 前提条件

- Node.js v20.x
- Java Runtime Environment (JRE 8.x以上) - DynamoDB Localの実行に必要
- AWS CLI - ローカルDynamoDBの操作に必要

### セットアップ手順

1. 依存関係のインストール

```bash
npm install
```

2. DynamoDB Localのインストール（初回のみ）

```bash
npm run db:install
```

3. DynamoDB Localの起動

```bash
npm run db:start
```

4. ローカルテーブルの作成（初回のみ）

```bash
npm run db:setup
```

5. テストデータの投入（任意）

```bash
npm run db:seed
```

6. テーブルの削除（必要な場合）

```bash
# 特定のテーブルを削除
npm run db:delete-table

# すべてのテーブルを削除
npm run db:delete-all

# テーブルを削除して再作成し、テストデータを投入
npm run db:reset
```

7. 開発サーバーの起動

```bash
npm run dev
```

## ビルドとデプロイ

### 自動デプロイ

Terraformによるインフラストラクチャのデプロイが完了していれば、以下のコマンド一つでAWS Lambdaにデプロイできます：

```bash
npm run deploy
```

このコマンドは以下の処理を自動的に行います：

1. バックエンドのコードをビルドして`function.zip`を作成
2. Terraformの出力から取得したLambda関数名を使用して関数コードをアップロード

### 個別のデプロイステップ

各ステップを個別に実行することも可能です：

```bash
# 1. ビルド
npm run build

# 2. Lambda関数へのアップロード
npm run upload
```

## npmスクリプト一覧

- `npm run dev` - 開発サーバーの起動
- `npm run build` - コードのビルドとzip作成
- `npm run upload` - ビルドしたzipファイルをLambda関数にアップロード
- `npm run deploy` - ビルドとアップロードを連続実行
- `npm run db:install` - DynamoDB Localのインストール
- `npm run db:start` - DynamoDB Localの起動
- `npm run db:setup` - ローカルテーブルの作成
- `npm run db:seed` - テストデータの投入
- `npm run db:delete-all` - すべてのテーブルを削除
- `npm run db:reset` - テーブルの再作成とテストデータ投入
- `npm run format` - Prettierによるコードフォーマット
- `npm run lint` - ESLintによるコード検証

- [開発ガイド](../docs/backend/development.md)
- [APIリファレンス](../docs/backend/api-reference.md)
- [トラブルシューティング](../docs/backend/troubleshooting.md)
