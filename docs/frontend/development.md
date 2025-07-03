# フロントエンド開発ガイド

このドキュメントでは、フロントエンドの開発環境のセットアップ方法と開発手順について説明します。

## 技術スタック

- **言語**: TypeScript
- **フレームワーク**: React 18
- **ビルドツール**: Vite
- **スタイリング**: Tailwind CSS
- **状態管理**: TanStack Query (React Query)
- **デプロイ先**: AWS Amplify

## 開発環境のセットアップ

ヒント: うまくいかない場合は、[トラブルシューティングガイド](./troubleshooting.md) を参照してください。

### 前提条件

- Node.js v20.x 以上
- npm 10.x 以上

### 依存関係のインストール

プロジェクトのルートディレクトリから以下のコマンドを実行します：

```bash
cd frontend
npm install
```

### 環境変数の設定

開発環境では、`.env.development` ファイルに環境変数を設定します（デフォルトで記載されています）

```
VITE_API_URL=http://localhost:3000
```

本番環境では、`.env.production` ファイルに本番環境の API エンドポイントを設定します（`npm run deploy`コマンドの中で自動的に設定されます）

```
VITE_API_URL=https://xxxxxxxxxx.execute-api.ap-northeast-1.amazonaws.com
```

## 開発サーバーの起動

開発サーバーを起動するには以下のコマンドを実行します：

```bash
cd frontend
npm run dev
```

これにより、Vite 開発サーバーが http://localhost:5173 で起動します。
ブラウザで開いて、アプリケーションの動作を確認できます。Vite は高速な HMR（Hot Module Replacement）をサポートしているため、コードを変更すると即座にブラウザに反映されます。

## プロジェクト構造

```
frontend/
├── src/
│   ├── components/    # UIコンポーネント
│   │   ├── Header.tsx    # ヘッダーコンポーネント
│   │   ├── Footer.tsx    # フッターコンポーネント
│   │   ├── UserList.tsx  # ユーザー一覧コンポーネント
│   │   └── UserItem.tsx  # 個々のユーザー表示コンポーネント
│   ├── hooks/         # カスタムフック
│   │   └── useUsers.ts   # ユーザーデータ取得フック
│   ├── types/         # 型定義
│   │   └── user.ts       # ユーザーデータの型定義
│   ├── assets/        # 静的アセット
│   │   └── react.svg     # Reactロゴ
│   ├── App.tsx        # メインアプリケーション
│   ├── App.css        # アプリケーションスタイル
│   ├── index.css      # グローバルスタイル
│   └── main.tsx       # エントリーポイント
├── public/            # 静的ファイル
├── index.html         # HTMLテンプレート
├── vite.config.ts     # Vite設定
├── tsconfig.json      # TypeScript設定
└── tailwind.config.js # Tailwind CSS設定
```

### 主要なファイルと役割

- **src/components/**: アプリケーションの UI コンポーネントを格納
  - **Header.tsx**: ヘッダーコンポーネント - アプリケーションのタイトルと基本的なナビゲーションを表示
  - **Footer.tsx**: フッターコンポーネント - アプリケーションのフッター情報を表示
  - **UserList.tsx**: ユーザー一覧を表示するコンポーネント - `useUsers` フックを使用してデータを取得
  - **UserItem.tsx**: 個々のユーザー情報を表示するコンポーネント - ユーザーデータを整形して表示
- **src/hooks/**: カスタム React フックを格納
  - **useUsers.ts**: ユーザーデータを取得するためのカスタムフック - TanStack Query を使用
- **src/types/**: TypeScript の型定義を格納
  - **user.ts**: ユーザーデータの型定義 - バックエンドのユーザーモデルと一致

```typescript
// 主要な型定義 (src/types/user.ts)
export type User = {
  userId: string; // ユーザーID（UUID形式）
  name: string; // ユーザー名
  email: string; // メールアドレス
  createdAt: string; // 作成日時（ISO 8601形式）
};
```

## スタイリング

このプロジェクトでは、Tailwind CSS を使用してスタイリングを行っています。Tailwind の設定は `tailwind.config.js` で行います。

Tailwind CSS はユーティリティファーストの CSS フレームワークで、HTML に直接クラスを適用することで素早くスタイリングができます。例：

```tsx
<div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4">
  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
    ユーザー情報
  </h2>
</div>
```

ダークモードも自動的にサポートされており、OS の設定に応じて適用されます。`dark:` プレフィックスを持つクラスはダークモード時に適用されます。

## データフェッチング

API からのデータ取得には、TanStack Query（旧 React Query）を使用しています。これにより、以下の機能が提供されます：

- データのキャッシュ
- 自動再取得
- ローディング状態の管理
- エラー処理

カスタムフック `useUsers` の実装例：

```typescript
// src/hooks/useUsers.ts
import { useQuery } from "@tanstack/react-query";
import type { User } from "../types/user";

const API_URL = import.meta.env.VITE_API_URL;

const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(`${API_URL}/users`);
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }
  return response.json();
};

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
};
```

コンポーネントでの使用例：

```tsx
// src/components/UserList.tsx の一部
const { data: users, isLoading, error } = useUsers();

if (isLoading) return <div>ローディング中...</div>;
if (error) return <div>エラーが発生しました</div>;
```

## AWS へのデプロイ手順

AWS にフロントエンドアプリケーションをデプロイするためには、はじめに terraform を使用して AWS リソースを構築する必要があります。

AWS リソースの構築が完了したら、フロントエンドのコードをデプロイするために以下のコマンドを実行します。

詳細は [デプロイ手順](../deployment.md) を参照してください。

```bash
cd frontend
npm run deploy
```

このコマンドは以下の処理を行います：

- Terraform の出力から API Gateway エンドポイントを取得して `.env.production` ファイルを作成
- フロントエンドのコードをビルド
- ビルドされたファイルを S3 バケットにアップロード
- AWS Amplify にデプロイメントを開始するよう通知

## コーディング規約

- コンポーネントはファイル名と同じ名前にする（例：`Header.tsx` には `Header` コンポーネントを定義）
- React コンポーネントは関数コンポーネントとして実装
- 複雑なロジックはカスタムフックに分離
- 型安全性を確保するために TypeScript の型定義を適切に使用

## 開発のヒント

- Vite の開発サーバーは高速な HMR（Hot Module Replacement）をサポートしているため、コードの変更は即座にブラウザに反映されます
- TanStack Query のキャッシュ機能を活用することで、不要なネットワークリクエストを減らし、ユーザー体験を向上させることができます
- 複雑なロジックはカスタムフックに分離することで、コンポーネントの可読性と再利用性が向上します
- Tailwind CSS の設定は `tailwind.config.js` でプロジェクトに合わせてカスタマイズできます
- 環境変数 `VITE_API_URL` を使用して、開発環境と本番環境での API 接続先を切り替えています
