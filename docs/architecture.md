# アーキテクチャ概要

このドキュメントでは、サンプルアプリケーションのアーキテクチャ設計について説明します。

## アーキテクチャ図

```mermaid
flowchart LR
  ユーザー[ユーザー] <-->|操作| ブラウザ
  ブラウザ -->|ページ取得| Frontend[フロントエンド]
  Frontend -->|"Reactアプリ(HTML/CSS/JS)"| ブラウザ
  ReactApp[Reactアプリ] -->|APIリクエスト| Backend[バックエンド]
  Backend -->|"APIレスポンス(JSON)"| ReactApp

  subgraph ブラウザ
   ReactApp
  end

  subgraph AWS or 開発者PC
    Frontend
    Backend
  end
```

## アプリケーションフロー

以下は、アプリケーションの基本的な実行フローです：

1. **ファイル配信**:

   - ユーザーがブラウザでアプリケーションの URL にアクセス
   - AWS Amplify が静的ファイル（HTML、CSS、JavaScript）をブラウザに配信
   - ブラウザで React アプリケーションが初期化・実行される

2. **API リクエスト**:

   - ブラウザ上で実行されている React アプリケーションがデータを必要とする
   - React アプリが TanStack Query（React Query）を使用して API Gateway に HTTP リクエストを送信
   - API Gateway がリクエストを Lambda 関数に転送

3. **バックエンド処理**:

   - Lambda 上の Hono.js アプリケーションがリクエストを処理
   - 必要に応じて DynamoDB からデータを取得または保存
   - 処理結果を API Gateway 経由でブラウザの React アプリに返す

4. **UI 更新**:
   - React アプリケーションがレスポンスデータを受け取り
   - React Query がデータをキャッシュ
   - コンポーネントが再レンダリングされ、UI が更新される

## 技術スタック

### フロントエンド

- **フレームワーク**: React 18
- **ビルドツール**: Vite
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **状態管理**: TanStack Query (React Query)
- **ホスティング**: AWS Amplify

### バックエンド

- **フレームワーク**: Hono.js
- **言語**: TypeScript
- **実行環境**: AWS Lambda + API Gateway
- **データベース**: Amazon DynamoDB

### インフラストラクチャ

- **IaC（Infrastructure as Code）**: Terraform
- **クラウドプロバイダー**: AWS

## コンポーネント詳細

### 1. フロントエンド (AWS Amplify と ブラウザ上の React アプリ)

```mermaid
flowchart LR
  ブラウザ -->|ページ取得| Amplify[AWS Amplify]
  Amplify -->|"Reactアプリ(HTML/CSS/JS)"| ブラウザ

   subgraph ユーザーのPC
      ブラウザ
   end
   subgraph AWS
      Amplify
   end
```

**AWS Amplify**は、フロントエンドアプリケーションの静的ファイル（HTML、CSS、JavaScript）をホスティングします。

- グローバル CDN 配信によるコンテンツの高速配信
- HTTPS 自動設定によるセキュアな通信

**ブラウザ上の React アプリ**は、ユーザーのブラウザで実行される SPA です。

- ブラウザで React アプリケーションが初期化・実行
- TanStack Query を使用した API リクエスト管理
- ユーザーインターフェースのレンダリング
- クライアントサイドでのルーティング

### 2. バックエンド (API Gateway, Lambda, DynamoDB)

```mermaid
flowchart LR
  ReactApp -->|APIリクエスト| APIGateway[API Gateway]
  APIGateway -->|リクエスト転送| Lambda[Lambda関数]
  Lambda -->|データ取得/保存| DynamoDB[DynamoDB]
  DynamoDB -->|データ返却| Lambda
  Lambda -->|レスポンス返却| APIGateway
  APIGateway -->|"APIレスポンス(JSON)"| ReactApp

   subgraph ユーザーのPC
      ブラウザ
   end
   subgraph ブラウザ
      ReactApp
   end
   subgraph AWS
      APIGateway
      Lambda
      DynamoDB
   end

```

**API Gateway**は、フロントエンドとバックエンド間のインターフェースとして機能します。

- RESTful API エンドポイントの提供
- CORS サポート（ブラウザからのクロスオリジンリクエストを許可）
- リクエストとレスポンスの変換

**AWS Lambda**は、バックエンドロジックを実行するサーバーレス環境です。

- Hono.js フレームワークを使用した Web アプリケーション
- イベント駆動型アーキテクチャによる効率的な実行
- 自動スケーリングによる負荷対応
- 従量課金制による費用最適化

**DynamoDB**は、アプリケーションデータを保存する NoSQL データベースです。

- スケーラブルなパフォーマンス
- 自動レプリケーションによる高可用性
- マネージドバックアップと復元
- きめ細かいアクセス制御

## デプロイフロー

このアプリケーションのデプロイは以下のステップで行われます：

1. Terraform を使用して AWS リソースをプロビジョニング
2. バックエンドコードをビルドして Lambda 関数にデプロイ
3. フロントエンドコードをビルドして Amplify にデプロイ

詳細なデプロイ手順は[デプロイ手順書](./deployment.md)を参照してください。

## セキュリティ考慮事項

- ブラウザ上の React アプリとバックエンド間の通信は HTTPS 経由
- Lambda 関数は最小権限の原則に基づいた IAM ロールを使用
- API Gateway は適切な CORS 設定を実装
- すべての AWS リソースは Terraform で管理され、監査可能

## スケーリング特性

このアーキテクチャは以下の点でスケーラブルです：

- API Gateway と Lambda は需要に応じて自動的にスケール
- DynamoDB はスループット設定を調整することで水平にスケール可能
- Amplify は自動的にグローバル CDN を通じてコンテンツを配信

## 将来の拡張性

このアーキテクチャは以下のような拡張が可能です：

- ユーザー認証のための AWS Cognito の統合
- バックエンドイベント処理のための SQS や EventBridge の追加
- キャッシュレイヤーとしての ElastiCache の導入
- CDN 設定の最適化のための CloudFront の統合
