# サンプルプロジェクトテンプレート
こんにちは。
AWS サーバーレスアーキテクチャを利用したシンプルなユーザー一覧表示アプリケーションのテンプレートです。モダンなウェブ開発の基本要素と、クラウドネイティブな開発プロセスを学ぶためのサンプルプロジェクトとして設計されています。
このブランチは高江洲のものだー
テストです

hoshikory

## 📋 概要

このプロジェクトは、シンプルなユーザー一覧表示機能を持つウェブアプリケーションで、以下のアーキテクチャを採用しています：

- **ブラウザ上の React アプリ**がユーザーインターフェースを提供
- **API Gateway + Lambda + DynamoDB**によるサーバーレスバックエンド
- **AWS Amplify**によるフロントエンドのホスティング
- **Terraform**によるインフラストラクチャのコード化（IaC）

```mermaid
flowchart LR
  ユーザー[ユーザー] <-->|操作| ブラウザ
  ブラウザ -->|Reactアプリ取得| Amplify[AWS Amplify]
  subgraph ブラウザ
    ReactApp[Reactアプリ]
  end
  ReactApp -->|APIリクエスト| APIGW[API Gateway]
  APIGW -->|呼び出し| Lambda
  Lambda -->|データ操作| DynamoDB
```

## 🚀 主な機能

- 💻 **フロントエンド**: React + TypeScript + Vite + Tailwind CSS
- 🔌 **バックエンド**: Hono.js + AWS Lambda + API Gateway
- 🗄️ **データベース**: DynamoDB
- 🏗️ **インフラ**: Terraform でコード化された AWS リソース
- 🧪 **開発環境**: DynamoDB Local によるローカル開発支援

## 🛠️ クイックスタート

```bash
# 必要なツールのインストールと最低限の設定 (MacOS)
# - HomeBrewのインストール
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# - Node.js, AWS CLI, Terraform, OpenJDKのインストール
brew install node awscli hashicorp/tap/terraform openjdk

# - AWS CLIの設定
aws configure set aws_access_key_id dummy
aws configure set aws_secret_access_key dummy
aws configure set region ap-northeast-1

# Javaのシンボリックリンク設定
sudo ln -sfn /opt/homebrew/opt/openjdk/libexec/openjdk.jdk /Library/Java/JavaVirtualMachines/openjdk.jdk

# リポジトリのクローン
git clone <リポジトリURL>
cd sample-project-template

# バックエンド(DB)の準備
cd backend
npm install
npm run db:install  # DynamoDB Localをインストール
npm run db:start    # DynamoDB Localを起動

# 別ターミナルでバックエンド(API)の準備
cd backend
npm run db:setup    # DynamoDB Localのテーブル作成
npm run db:seed     # DynamoDB Localに初期データを投入
npm run dev         # 開発サーバー起動

# 別ターミナルでフロントエンドの準備
cd frontend
npm install
npm run dev       # 開発サーバー起動
```

🍻 これで http://localhost:5173 からアプリケーションにアクセスできます。

何かうまくいかない場合は、[トラブルシューティングガイド](./docs/troubleshooting.md)を参照してください。

また、 `tools/doctor.sh` スクリプトを実行すると、環境のチェックと必要なツールのインストールができます。

## 📚 プロジェクトドキュメント

詳細は各ドキュメントを参照してください：

- [**アーキテクチャ概要**](./docs/architecture.md) - システム設計と構成要素の詳細
- [**デプロイ手順**](./docs/deployment.md) - AWS へのデプロイ方法

### 開発ガイド

- [**フロントエンド開発**](./docs/frontend/development.md) - フロントエンド(React アプリ)開発ガイド
- [**バックエンド開発**](./docs/backend/development.md) - バックエンド API(Hono.js)開発ガイド
- [**データベース設計**](./docs/backend/database.md) - DynamoDB スキーマと設計
- [**API リファレンス**](./docs/backend/api-reference.md) - エンドポイント仕様

## 🧩 プロジェクト構成

```
/ (root)
├── backend/    # Hono.jsバックエンド (AWS Lambda)
├── frontend/   # Reactフロントエンド (Vite)
├── terraform/  # AWSインフラリソース定義
├── tools/      # 開発支援ツール
└── docs/       # プロジェクトドキュメント
```
