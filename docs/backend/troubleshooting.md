# トラブルシューティングガイド

このドキュメントでは、バックエンド開発中に遭遇する可能性のある問題と解決策について説明します。

`<リポジトリのルート>/tools/doctor.sh` スクリプトを実行することで、セットアップの問題を自動的に診断することができます。以下のコマンドを実行してください:

```bash
cd <リポジトリのルート>
tools/doctor.sh
```

## DynamoDB 関連の問題

### DynamoDB Local が起動しない

**症状**: `npm run db:start` コマンドを実行しても、DynamoDB Local が起動しない。

**解決策**:

1. Java がインストールされていることを確認:

   ```bash
   java -version
   ```

   Java 8 以上がインストールされていることを確認してください。

2. DynamoDB Local のファイルが正しい場所にあることを確認:

   ```bash
   ls -la ../tools/dynamodb-local/
   ```

   `DynamoDBLocal.jar` ファイルが存在することを確認してください。

3. 再インストールを試みる:
   ```bash
   npm run db:install
   ```

### テーブル作成エラー

**症状**: `npm run db:setup` コマンドを実行すると、エラーが発生する。

**解決策**:

1. DynamoDB Local が起動していることを確認してください。
2. AWS CLI がインストールされていることを確認:
   ```bash
   aws --version
   ```
3. テーブルが既に存在する場合は、削除してから再作成:
   ```bash
   npm run db:delete-all
   npm run db:setup
   ```

## API サーバー関連の問題

### API 開発サーバーが起動しない

**症状**: `npm run dev` コマンドを実行しても、サーバーが起動しない。

**解決策**:

1. 依存関係が正しくインストールされていることを確認:

   ```bash
   npm install
   ```

2. ポート 3000 が他のプロセスで使用されていないことを確認:

   ```bash
   lsof -i :3000
   ```

   使用中のプロセスがある場合は、そのプロセスを終了するか、別のポートを使用してください。

3. TypeScript コンパイルエラーを確認:
   エラーメッセージを確認し、コードの問題を修正してください。

### データが取得できない

**症状**: `/users` エンドポイントからデータが返ってこない。

**解決策**:

1. テーブルにデータが存在することを確認:

   ```bash
   aws dynamodb scan --table-name users-table --endpoint-url http://localhost:8000
   ```

2. シードデータを投入:

   ```bash
   npm run db:seed
   ```

3. DynamoDB サービスの接続設定を確認:
   `src/services/dynamoDBService.ts` ファイルで、正しいエンドポイントとリージョンが設定されていることを確認してください。

## その他の問題

問題が解決しない場合は、以下を試してください:

1. ログを詳細に確認して、エラーメッセージを特定する
2. 依存関係を最新バージョンに更新する
3. Node.js のバージョンが要件（v20.x）を満たしていることを確認する
