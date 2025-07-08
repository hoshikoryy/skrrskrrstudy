import {
  DynamoDBClient,
  DeleteTableCommand,
  ListTablesCommand,
} from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

// DynamoDBクライアントの初期化（ローカル用）
const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  // endpoint: "http://localhost:8000",
});

const docClient = DynamoDBDocumentClient.from(dbClient);

/**
 * ローカルのDynamoDBテーブルをすべて削除する
 */
async function deleteAllTables() {
  try {
    console.log("ローカルDynamoDBのテーブルを一覧取得しています...");

    // テーブル一覧を取得
    const listCommand = new ListTablesCommand({});
    const listResponse = await docClient.send(listCommand);

    if (!listResponse.TableNames || listResponse.TableNames.length === 0) {
      console.log("削除するテーブルがありません。");
      return;
    }

    console.log(
      `${listResponse.TableNames.length}個のテーブルが見つかりました。削除を開始します...`,
    );

    // 各テーブルを削除
    for (const tableName of listResponse.TableNames) {
      console.log(`テーブル '${tableName}' を削除しています...`);

      const deleteCommand = new DeleteTableCommand({
        TableName: tableName,
      });

      await docClient.send(deleteCommand);
      console.log(`テーブル '${tableName}' の削除が完了しました。`);
    }

    console.log("すべてのテーブルの削除が完了しました。");
  } catch (error) {
    console.error("テーブル削除中にエラーが発生しました:", error);
    process.exit(1);
  }
}

// スクリプトを実行
deleteAllTables();
