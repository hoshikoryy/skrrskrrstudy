# DynamoDB データベース設計

このドキュメントでは、サンプルアプリケーションで使用されている DynamoDB のデータベース設計について説明します。

## テーブル設計

本アプリケーションでは、以下のテーブルを使用しています：

### users-table

ユーザー情報を格納するテーブルです。

#### テーブル仕様

- **テーブル名**: `users-table`
- **パーティションキー**: `userId` (String)
- **読み込み/書き込みキャパシティモード**: オンデマンド (PAY_PER_REQUEST)
  - 読み込み/書き込みキャパシティはリクエストに応じて自動的にスケールします

#### データモデル

```typescript
type User = {
  userId: string; // パーティションキー、UUID形式
  name: string; // ユーザー名
  email: string; // メールアドレス
  createdAt: string; // 作成日時（ISO 8601形式）
};
```

#### テーブル定義（JSON 形式）

```json
{
  "TableName": "users-table",
  "KeySchema": [{ "AttributeName": "userId", "KeyType": "HASH" }],
  "AttributeDefinitions": [{ "AttributeName": "userId", "AttributeType": "S" }],
  "BillingMode": "PAY_PER_REQUEST"
}
```

## DynamoDB Local

開発環境では、AWS アカウントに接続せずにローカルで DynamoDB を実行できる「DynamoDB Local」を使用しています。

### DynamoDB Local の特徴

- JRE (Java Runtime Environment) 上で動作
- ポート 8000 でリクエストを受け付け
- 本番の DynamoDB と同じ API を提供
- データはローカルのファイルシステムに保存
- インターネット接続不要で開発可能

### 使用方法

詳細な使用方法は[バックエンド開発ガイド](./development.md)を参照してください。

```bash
# DynamoDB Localの起動
npm run db:start

# テーブルの作成
npm run db:setup

# テストデータの投入
npm run db:seed

# GUIツールの起動
npm run db:admin
```

## AWS DynamoDB との相違点

DynamoDB Local と本番の AWS DynamoDB には以下の相違点があります：

1. **認証**: DynamoDB Local では認証情報が不要（`AWS_ACCESS_KEY_ID`や`AWS_SECRET_ACCESS_KEY`は無視される）
2. **遅延**: DynamoDB Local では実際のネットワーク遅延が発生しない
3. **クォータ**: DynamoDB Local ではサービスクォータ（制限）が適用されない
4. **グローバルセカンダリインデックス**: DynamoDB Local ではグローバルセカンダリインデックスの作成が即時完了する
5. **課金**: DynamoDB Local では課金が発生しない

## データアクセスパターン

現在のアプリケーションでは、以下のデータアクセスパターンをサポートしています：

1. すべてのユーザーの取得: DynamoDB Scan オペレーションを使用

```typescript
// src/services/dynamoDBService.ts
export async function getAllUsers(): Promise<User[]> {
  const command = new ScanCommand({
    TableName: TABLE_NAME,
  });

  try {
    const response = await docClient.send(command);
    return (response.Items as User[]) || [];
  } catch (error) {
    throw new Error("Failed to fetch users from DynamoDB", { cause: error });
  }
}
```
