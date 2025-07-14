# フロントエンド (React + Vite)

このプロジェクトは、研修用のシンプルなユーザー一覧表示アプリケーションのフロントエンド部分です。React と Vite を使用して構築されています。

aaaa

## 技術スタック

- **React**: ^19.1.0
- **TypeScript**: ~5.8.3
- **Vite**: ^6.3.5
- **TanStack Query**: ^5.29.0 (API データの取得と状態管理)
- **Tailwind CSS**: ^3.4.1 (スタイリング)

## 機能

- ユーザー一覧の表示
- レスポンシブデザイン
- ダークモード対応

## プロジェクト構成

```
frontend/
├── src/
│   ├── components/    # UIコンポーネント
│   │   ├── Header.tsx      # ヘッダーコンポーネント
│   │   ├── Footer.tsx      # フッターコンポーネント
│   │   ├── UserList.tsx    # ユーザー一覧コンポーネント
│   │   └── UserItem.tsx    # ユーザー項目コンポーネント
│   ├── hooks/         # カスタムフック
│   │   └── useUsers.ts     # ユーザーデータ取得フック
│   ├── types/         # 型定義
│   │   └── user.ts         # ユーザー型定義
│   ├── App.tsx        # メインアプリケーション
│   └── main.tsx       # エントリーポイント
├── .env.development   # 開発環境設定
└── ...
```

## 開発方法

### 環境変数の設定

`.env.development` ファイルにバックエンド API の URL を設定しています：

```
VITE_API_URL=http://localhost:3000
```

### 開発サーバーの起動

```bash
npm run dev
```

### ビルド

```bash
npm run build
```

## デプロイ

### 自動デプロイ

フロントエンドは、Terraform で作成されたインフラを利用して簡単にデプロイできます。

```bash
# 依存パッケージのインストール
npm install

# デプロイの実行
npm run deploy
```

このコマンドは以下の処理を自動的に行います：

1. Terraform の出力から API Gateway エンドポイントを取得して `.env.production` ファイルを作成
2. TypeScript のコンパイルと Vite によるビルド
3. ビルドされたファイルを S3 バケットにアップロード
4. AWS Amplify にデプロイメントを開始するよう通知

デプロイが完了すると、コンソールに Amplify アプリケーションの URL が表示されます。

### 個別のデプロイステップ

各ステップを個別に実行することも可能です：

```bash
# 1. 環境変数の設定
npm run createenv

# 2. ビルド
npm run build

# 3. S3へのアップロード
npm run upload

# 4. Amplifyへのデプロイ通知
npm run publish
```

## npm スクリプト一覧

- `npm run dev` - 開発サーバーの起動
- `npm run build` - TypeScript のコンパイルとビルド
- `npm run lint` - ESLint によるコード検証
- `npm run preview` - ビルドされたアプリケーションのプレビュー
- `npm run createenv` - API Gateway エンドポイント URL 取得と.env.production ファイル作成
- `npm run upload` - ビルドされたファイルを S3 バケットにアップロード
- `npm run publish` - Amplify にデプロイメント開始を通知
- `npm run deploy` - 上記のデプロイステップをすべて実行

```bash
npm run deploy
```

AWS へのデプロイは、AWS Amplify Hosting を使用して行います。詳細は `docs/deployment.md` を参照してください。
