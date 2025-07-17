import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

// DynamoDBクライアントの初期化（ローカル用）
const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  endpoint: "http://localhost:8000/",
});

const docClient = DynamoDBDocumentClient.from(dbClient);

// ダミーデータ
const progresses = [
  {
    progressId: uuidv4(),
    userId: "1",
    taskId: "1",
    completed: false,
  },
];

// メイン処理
async function seedData() {
  console.log("ダミーデータを投入しています...");

  try {
    console.log("\n[進捗データ投入開始]");
    for (const prog of progresses) {
      const command = new PutCommand({
        TableName: "progress_table", // 進捗テーブル名
        Item: prog,
      });
      await docClient.send(command);
      console.log(`✅ 進捗追加: Task ${prog.taskId}, User ${prog.userId}`);
    }
    console.log("[進捗データ投入完了]");
    console.log("\n--- 全てのダミーデータ投入が完了しました！ ---");

  } catch (error) {
    console.error("\n--- エラーが発生しました ---");
    console.error("エラー:", error);
    console.error("データ投入が中断された可能性があります。");
  }
}

// スクリプト実行
seedData();
