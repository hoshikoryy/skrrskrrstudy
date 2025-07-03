# バックエンド開発ガイド

このドキュメントでは、バックエンド（API サーバー）の開発環境のセットアップ方法と、ローカルでの開発手順について説明します。

## 技術スタック

- **言語**: TypeScript
- **ランタイム**: Node.js v20.x
- **API フレームワーク**: [Hono.js](https://hono.dev/)
- **デプロイ先**: AWS Lambda + API Gateway
- **データベース**: Amazon DynamoDB
- **開発ツール**:
  - DynamoDB Local (ローカル開発用)
  - dynamodb-admin (GUI 管理ツール)
  - tsx (TypeScript の直接実行)

## プロジェクト構造

```
backend/
├── src/
│   ├── index.ts            # アプリケーションのエントリーポイント
│   ├── models/             # データモデル
│   │   └── user.ts         # ユーザーモデルの型定義
│   ├── services/           # ビジネスロジック
│   │   └── dynamoDBService.ts # DynamoDBとの接続処理
│   └── scripts/            # 各種スクリプト
│       ├── deleteAllTables.ts # テーブル削除スクリプト
│       └── seedData.ts     # テストデータ投入スクリプト
├── build/                  # ビルド成果物
│   └── function.zip        # Lambda用のデプロイパッケージ
├── dynamodb-table-schema.json # DynamoDBのテーブル定義
└── dynamodb-local-metadata.json # DynamoDBローカル設定
```

## 開発環境のセットアップ

ヒント: うまくいかない場合は、[トラブルシューティングガイド](./troubleshooting.md) を参照してください。

### 前提条件

- Node.js v20.x
- Java Runtime Environment (JRE 8.x 以上) - DynamoDB Local の実行に必要
- AWS CLI - ローカル DynamoDB の操作に必要

### 開発サーバーの起動手順

#### 依存関係のインストール(初回のみ)

```bash
cd backend
npm install
npm run db:install
```

`npm run db:install` コマンドは DynamoDB Local と管理ツールをインストールします。このコマンドは最初の一回だけ実行する必要があります。

#### DynamoDB Local 起動とテーブルのセットアップ

##### 1. DynamoDB Local の起動

```bash
cd backend
npm run db:start
```

このコマンドは、DynamoDB Local を起動します。以降は別のターミナルウィンドウを開いて実行してください。DynamoDB Local は Java で実装されており、ポート 8000 でリクエストを受け付けます。

##### 2. ローカルテーブルの作成

```bash
cd backend
npm run db:setup
```

このコマンドは `dynamodb-table-schema.json` で定義されたテーブルをローカル DynamoDB に作成します。テーブルの定義は以下の通りです：

```json
{
  "TableName": "users-table",
  "KeySchema": [{ "AttributeName": "userId", "KeyType": "HASH" }],
  "AttributeDefinitions": [{ "AttributeName": "userId", "AttributeType": "S" }],
  "ProvisionedThroughput": {
    "ReadCapacityUnits": 5,
    "WriteCapacityUnits": 5
  }
}
```

##### 3. テストデータの投入（任意）

```bash
npm run db:seed
```

このコマンドは `src/scripts/seedData.ts` を実行し、テスト用のユーザーデータを DynamoDB に投入します。これにより、開発時に実際のデータを使ってアプリケーションをテストできるようになります。

テストデータの例：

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

##### 4. Dynamo DB Local の確認

DynamoDB Local が正しく起動しているかを確認するために、以下のコマンドを実行します：
これにより、ローカル DynamoDB に接続し、テーブルの一覧を取得します。

```bash
aws dynamodb list-tables --endpoint-url http://localhost:8000
```

実行結果例：

```bash
$ aws dynamodb list-tables --endpoint-url http://localhost:8000

{
    "TableNames": [
        "users-table"
    ]
}
```

##### 5. DynamoDB Local の GUI 操作画面の起動と確認

DynamoDB Local の GUI 操作画面を起動するには、以下のコマンドを実行します：

```bash
npm run db:admin
```

このコマンドを実行後、ブラウザで `http://localhost:8001` にアクセスすると、DynamoDB Local の管理画面が表示されます。この管理画面では以下の操作が可能です：

- テーブル一覧の表示
- テーブル内のデータの閲覧・編集
- テーブルの作成・削除
- 項目（レコード）の追加・編集・削除
- クエリの実行

#### API サーバーの起動

##### 1. サーバーの起動

```bash
cd backend
npm run dev
```

これで、`http://localhost:3000` でバックエンドサーバーが起動します。このコマンドは `tsx watch` を使用して、TypeScript ファイルを直接実行し、ファイルの変更を監視して自動的に再起動します。

実行結果例：

```bash
$ npm run dev

> dev
> NODE_ENV=development YOUCH_CAUSE=4 tsx watch src/index.ts

Server is running on http://localhost:3000
```

## API テスト方法

起動した API サーバーをテストするには、以下の方法があります：

### ブラウザでのテスト

単純な GET リクエストであれば、ブラウザから直接アクセスできます：

- `http://localhost:3000` - ヘルスチェック
- `http://localhost:3000/users` - ユーザー一覧

### curl コマンドでのテスト

```bash
# ヘルスチェック
curl http://localhost:3000

# ユーザー一覧取得
curl http://localhost:3000/users
```

### API クライアントツールでのテスト

Postman、Insomnia、VSCode の Rest Client などのツールを使用して、より複雑なリクエストをテストできます。

##### 2. API の確認

ブラウザや curl などのツールを使用して、以下のエンドポイントにアクセスしてみてください：

- `GET http://localhost:3000/` - ヘルスチェック用エンドポイント
- `GET http://localhost:3000/users` - ユーザー一覧を取得するエンドポイント

実行結果例：

```bash
$ curl http://localhost:3000
{"message":"Training User API is running!"}
```

```bash
$ curl localhost:3000/users
[{"name":"佐藤 花子","createdAt":"2025-06-02T04:19:15.165Z","userId":"763e62e5-d7d6-44f9-8d5f-8bb9bf039167","email":"hanako.sato@example.com"},{"name":"田中 優子","createdAt":"2025-06-02T04:19:15.165Z","userId":"70c915a3-b9f6-4cd7-9072-4d0946b9d4a3","email":"yuko.tanaka@example.com"},{"name":"鈴木 一郎","createdAt":"2025-06-02T04:19:15.165Z","userId":"1e593a18-8a58-47df-9c3b-724abdbf66d4","email":"ichiro.suzuki@example.com"},{"name":"山田 太郎","createdAt":"2025-06-02T04:19:15.163Z","userId":"1b9a3391-a09b-43e6-bf1b-9adc82f24338","email":"taro.yamada@example.com"},{"name":"伊藤 健太","createdAt":"2025-06-02T04:19:15.165Z","userId":"0599b3ef-e359-4383-8247-bbe407e7e979","email":"kenta.ito@example.com"}]
```

これで、バックエンドサーバー（API）のローカル開発環境がセットアップされ、API エンドポイントにアクセスできるようになりました。

## AWS へのデプロイ手順

AWS にバックエンドサーバーをデプロイするためには、はじめに terraform を使用して AWS リソースを構築する必要があります。

AWS リソースの構築が完了したら、バックエンドのコードをデプロイするために以下のコマンドを実行します。

詳細は `docs/deployment.md` を参照してください。

```bash
npm run deploy
```

このコマンドは以下の処理を行います：

- バックエンドのコードをビルドして `function.zip` を作成
- Terraform の出力から取得した Lambda 関数名を使用して関数コードをアップロード

## 開発のヒント

- 環境変数 `NODE_ENV=development` によって、ローカル開発時は DynamoDB Local に接続します
- 本番環境では AWS 上の DynamoDB に自動的に接続します
- `npm run dev` コマンドで開発サーバーを起動すると、コードの変更が自動的に反映されます
