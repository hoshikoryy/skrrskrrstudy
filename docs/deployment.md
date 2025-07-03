# デプロイ手順書

このドキュメントでは、サンプルアプリケーションのデプロイ手順について詳細に説明します。このプロジェクトは、以下のコンポーネントで構成されています：

- フロントエンド: React（Vite）アプリケーション → AWS Amplify
- バックエンド: AWS Lambda 上の Hono アプリケーション → API Gateway 経由で公開
- インフラ: Terraform で管理される AWS リソース（API Gateway、Lambda、DynamoDB、S3、Amplify）

## 前提条件

デプロイを開始する前に、以下の前提条件を満たしていることを確認してください：

1. AWS アカウントを持っていること
2. AWS CLI がインストールされ、適切に設定されていること
   - インストールガイド: https://aws.amazon.com/cli/
   - 設定ガイド: `aws configure`（AWS アクセスキーと秘密キーが必要）
3. Terraform（バージョン 1.8 以上）がインストールされていること
   - インストールガイド: https://developer.hashicorp.com/terraform/install
4. Node.js（バージョン 20.x）がインストールされていること
   - インストールガイド: https://nodejs.org/

## 1. AWS 認証情報の設定

まず、ローカルの aws コマンドがデフォルトで ap-northeast-1 リージョンを使用するように設定します。これにより、API Gateway や Lambda などのリソースが正しいリージョンで作成されます。

```bash
aws configure set default.region ap-northeast-1
```

次に、AWS CloudShell を使用して一時的な認証情報を取得します。

1. AWS マネジメントコンソールにログインします
2. CloudShell を開きます（コンソール上部の右側にある CloudShell アイコンをクリック）
3. 以下のコマンドを実行して認証情報をエクスポートします：

```bash
aws configure export-credentials --format env
```

4. 出力された認証情報をコピーし、ローカル PC のターミナルに貼り付け実行します。出力例は以下のようになります：

```bash
export AWS_ACCESS_KEY_ID="出力されたアクセスキーID"
export AWS_SECRET_ACCESS_KEY="出力されたシークレットアクセスキー"
export AWS_SESSION_TOKEN="出力されたセッショントークン"
export AWS_SESSION_EXPIRATION="出力されたセッションの有効期限"
```

AWS 認証情報が正しく設定されたか確認するには以下のコマンドを実行します：

```bash
aws sts get-caller-identity
```

正しく設定されていれば、以下のような出力が表示されます：

```json
{
  "UserId": "AROAXXXXXXXXXXXXXXXXX:user",
  "Account": "123456789012",
  "Arn": "arn:aws:sts::123456789012:assumed-role/role-name/user"
}
```

注意：ここで取得される認証情報は 15 分ほどで無効になります。AWS にアクセスするコマンドがエラーになる場合は、再度 CloudShell から認証情報を取得し、同様に設定してください。

## 2. Terraform 状態管理リソースの作成

**注意：このステップは、チームごとに 1 回だけ実行する必要があります。チームの他のメンバーが実施した場合はスキップしてください。**

最初に、Terraform の状態を管理するためのユニークな S3 バケットを作成します。これはチームごとに 1 回だけ行う必要があります。

```bash
cd terraform/remote-state
terraform init
terraform apply"
```

プロンプトが表示されたら、`yes` と入力して確定します。実行が完了すると、生成された S3 バケット名が出力されます：

```
Outputs:

s3_bucket_name = "training-tfstate-a1b2c3d4"
```

この出力された `s3_bucket_name` の値をメモし、チームメンバーに共有してください。次のステップで使用します。

もし、この値がわからなくなってしまった場合は、AWS マネジメントコンソールにログインし、S3 サービスを開いて、`training-tfstate-` で始まるバケットを探してください。

### Terraform 状態管理の説明

このステップでは以下のことを行っています：

1. Terraform 状態ファイル（.tfstate）を保存するための S3 バケットを作成
2. 状態ファイルのバージョニングを有効化
3. 状態ファイルの暗号化を設定
4. 状態ファイルへのアクセスを制限

これにより、チームメンバー間で同じインフラストラクチャ定義を共有し、変更を追跡できるようになります。

## 3. インフラストラクチャのデプロイ

**_ 注意：このステップ以降は、各メンバーが実施して OK です _**

生成された S3 バケットを使用して、メインの Terraform ディレクトリに移動し、インフラストラクチャをデプロイします：

```bash
cd ../
terraform init -backend-config="bucket=前ステップで出力されたS3バケット名"
```

例：

```bash
terraform init -backend-config="bucket=teamA-training-tfstate-a1b2c3d4"
```

この`init`コマンドを実行すると、先ほど作成した S3 バケットに状態を保存するよう設定されます。

次に、変更内容を確認するために、`plan`コマンドを実行します：

```bash
terraform plan
```

このコマンドは、Terraform が作成するリソースの一覧を表示します。主に以下のリソースが作成されます：

- API Gateway - バックエンド API 用のエンドポイント
- Lambda 関数 - バックエンドの Hono アプリケーション実行環境
- DynamoDB テーブル - ユーザーデータの保存先
- Amplify アプリケーション - フロントエンドのホスティング
- IAM ロールとポリシー - 必要な権限設定
- S3 バケット - デプロイアーティファクト用

問題がなければ、次のステップに進みます。

最後に、`apply`コマンドを実行してインフラストラクチャをデプロイします：

```bash
terraform apply
```

## 4. アプリケーションのデプロイ

インフラストラクチャの構築が完了したら、バックエンドとフロントエンドのアプリケーションコードをデプロイします。

### 4.1 バックエンドのデプロイ

バックエンドコードを AWS Lambda にデプロイするには、以下のコマンドを実行します：

```bash
cd backend
npm install
npm run deploy
```

このコマンドは以下の処理を行います：

1. プロジェクトをビルド（TypeScript のコンパイル）
2. 依存関係を含めたデプロイパッケージを作成
3. Lambda 関数にデプロイ

成功すると、以下のような出力が表示されます：

```
> deploy
> npm run build && cd build && zip -r function.zip . && aws lambda update-function-code --function-name training-app-function --zip-file fileb://function.zip

...
{
    "FunctionName": "training-app-function",
    "LastModified": "2025-06-02T01:23:45.678+0000",
    "State": "Active",
    "Version": "1"
}
```

### 4.2 フロントエンドのデプロイ

フロントエンドコードを AWS Amplify にデプロイするには、以下のコマンドを実行します：

```bash
cd frontend
npm install
npm run deploy
```

このコマンドは以下の処理を行います：

1. バックエンド API のエンドポイントを.env.production ファイルに設定
2. プロジェクトをビルド（npm run build）
3. ビルド成果物を Amplify にデプロイ

成功すると、以下のような出力が表示されます：

```
> deploy
> node scripts/update-env.js && npm run build && aws amplify start-deployment --app-id xxx --branch-name main --source-url s3://...

...
Application deployed successfully!
Frontend URL: https://xxxxxxxx.amplifyapp.com
```

## 5. デプロイの確認

デプロイが完了したら、以下の URL にアクセスしてアプリケーションが正しく動作していることを確認します：

- フロントエンド: Terraform の出力に表示された `amplify_app_url` の値
  例: https://xxxxxxxx.amplifyapp.com

- バックエンド API: Terraform の出力に表示された `api_endpoint` の値
  例: https://xxxxxxxxxx.execute-api.ap-northeast-1.amazonaws.com

API エンドポイントが正しく動作しているか確認するには、以下のコマンドを実行します：

```bash
curl https://xxxxxxxxxx.execute-api.ap-northeast-1.amazonaws.com
```

以下のような応答があれば成功です：

```json
{ "message": "Training User API is running!" }
```

## 6. トラブルシューティング

デプロイ中に問題が発生した場合、以下の確認を行ってください：

1. **AWS 認証情報**: `aws sts get-caller-identity` コマンドを実行して、認証情報が正しく設定されているか確認します。
2. **Terraform ログ**: terraform 実行時のエラーメッセージを確認します。
3. **Lambda 関数ログ**: AWS CloudWatch で Lambda 関数のログを確認します。
4. **Amplify ビルドログ**: Amplify コンソールでビルドログを確認します。

詳細なトラブルシューティングは各サービスのドキュメントを参照してください。

プロンプトが表示されたら、`yes` と入力して確定します。

デプロイが完了すると、以下のような出力が表示されます：

```
Outputs:

amplify_app_id = "d2qb0y9a0q3wlp"
amplify_app_url = "https://staging.d2qb0y9a0q3wlp.amplifyapp.com"
api_gateway_endpoint = "https://79wleqfh17.execute-api.ap-northeast-1.amazonaws.com/"
frontend_bucket_name = "training-frontend-d9a0f118"
frontend_bucket_uri = "s3://training-frontend-d9a0f118"
lambda_function_name = "training-user-api-lambda"
```

このアウトプットの値は、バックエンドやフロントエンドのデプロイコマンドの中で参照されます。
（特にメモしたりする必要はありませんが、どのように使用されるか興味がある方は、 `frontend/package.json` や `backend/package.json` を読んでみてください。）

## 4. バックエンドとフロントエンドのデプロイ

Terraform でインフラストラクチャのデプロイが完了したら、バックエンドとフロントエンドのデプロイは非常に簡単になります。各ディレクトリで `npm run deploy` コマンドを実行するだけです。

### バックエンドのデプロイ

```bash
cd ../backend
npm install
npm run deploy
```

このコマンドは以下の処理を行います：

1. バックエンドのコードをビルドして`function.zip`を作成
2. Terraform の出力から取得した Lambda 関数名を使用して関数コードをアップロード

### フロントエンドのデプロイ

```bash
cd ../frontend
npm install
npm run deploy
```

このコマンドは以下の処理を行います：

1. Terraform の出力から API Gateway エンドポイントを取得して`.env.production`ファイルを作成
2. フロントエンドのコードをビルド
3. ビルドされたファイルを S3 バケットにアップロード
4. AWS Amplify にデプロイメントを開始するよう通知

デプロイが完了すると、コンソールに Amplify アプリケーションの URL が表示されます。この URL にアクセスして、アプリケーションが正常に動作していることを確認してください。

## 7. インフラの更新とアプリケーションの再デプロイ

インフラに変更が必要な場合は、Terraform ファイルを編集し、再度 `terraform apply` を実行します：

```bash
cd ../terraform
terraform apply
```

その後、バックエンドとフロントエンドを再デプロイします：

```bash
cd ../backend
npm run deploy

cd ../frontend
npm run deploy
```

## 8. デプロイの自動化（CI/CD）

このプロジェクトは、GitHub Actions 等の CI/CD パイプラインで自動デプロイするように拡張することも可能です。その場合は以下のステップを自動化します：

1. Terraform によるインフラストラクチャのデプロイ
2. バックエンドのビルドとデプロイ
3. フロントエンドのビルドとデプロイ

## トラブルシューティング

### Lambda 関数が実行されない

- Lambda 実行ロールが適切な権限を持っているか確認してください
- CloudWatch ログを確認して、エラーメッセージを特定してください

### API Gateway が正しく動作しない

- CORS の設定が正しいか確認してください
- Lambda 統合の設定が正しいか確認してください

### フロントエンドから API にアクセスできない

- Terraform の出力で正しい API Gateway エンドポイントが取得できているか確認してください
- ブラウザの開発者ツールでネットワークリクエストを確認し、エラーを特定してください

### Amplify デプロイが失敗する

- S3 バケットへのアップロードが成功しているか確認してください
- Amplify アプリケーションとブランチが正しく設定されているか確認してください
