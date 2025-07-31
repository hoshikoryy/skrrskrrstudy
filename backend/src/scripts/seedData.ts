import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import { users } from "./testData/user_table";
import { licenses } from "./testData/license_table";
import { tasks } from "./testData/task_table";
import { talks } from "./testData/talk_table";
import { images } from "./testData/image_table";


// DynamoDBクライアントの初期化（ローカル用）
const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  // endpoint: "http://localhost:8000",
});

const docClient = DynamoDBDocumentClient.from(dbClient);

// studyings と progresses はデータ投入がないため、そのままにしておきます
const studying: any[] = []; // 型定義があればより良いです
const progress: any[] = []; // 型定義があればより良いです

// メイン処理
async function seedData() {
  console.log("ダミーデータを投入しています...");

  try {
      // --- ユーザーデータの投入 ---
      console.log("\n[ユーザーデータ投入開始]");
      for (const user of users) {
        const command = new PutCommand({
          TableName: "user_table", // ユーザーテーブル名
          Item: user,
        });
        await docClient.send(command);
        console.log(`✅ ユーザー追加: ${user.userName || user.email} (ID: ${user.userId})`);
      }
      console.log("[ユーザーデータ投入完了]");

      // --- ライセンスデータの投入 ---
      console.log("\n[ライセンスデータ投入開始]");
      for (const license of licenses) {
        const command = new PutCommand({
          TableName: "license_table", // ライセンステーブル名
          Item: license,
        });
        await docClient.send(command);
        console.log(`✅ ライセンス追加: ${license.licenseName} (ID: ${license.licenseId})`);
      }
      console.log("[ライセンスデータ投入完了]");

      // --- タスクデータの投入 ---
      console.log("\n[タスクデータ投入開始]");
      for (const task of tasks) {
        const command = new PutCommand({
          TableName: "task_table", // タスクテーブル名
          Item: task,
        });
        await docClient.send(command);
        console.log(`✅ タスク追加: ${task.taskName} (ID: ${task.taskId}, License ID: ${task.licenseId})`);
      }
      console.log("[タスクデータ投入完了]");

      // --- トークデータの投入 ---
      console.log("\n[トークデータ投入開始]");
      for (const talk of talks) {
        const command = new PutCommand({
          TableName: "talk_table", // トークテーブル名
          Item: talk,
        });
        await docClient.send(command);
        console.log(`✅ トーク追加: ${talk.content} (ID: ${talk.talkId})`);
      }
      console.log("[トークデータ投入完了]");
      console.log("\n--- 全てのダミーデータ投入が完了しました！ ---");

      // --- 画像データの投入 ---
      console.log("\n[画像データ投入開始]");
      for (const image of images) {
        const command = new PutCommand({
          TableName: "image_table", // 画像テーブル名
          Item: image,
        });
        await docClient.send(command);
        console.log(`✅ 画像追加: ${image.fileName} (ID: ${image.imageId})`);
      }
      console.log("[画像データ投入完了]");

  } catch (error) {
    console.error("\n--- エラーが発生しました ---");
    console.error("エラー:", error);
    console.error("データ投入が中断された可能性があります。");
  }
}

// スクリプト実行
seedData();
