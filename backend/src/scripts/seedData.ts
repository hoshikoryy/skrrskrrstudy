import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

// DynamoDBクライアントの初期化（ローカル用）
const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  // endpoint: "http://localhost:8000",
});

const docClient = DynamoDBDocumentClient.from(dbClient);

// ダミーユーザーデータ
const users = [
  {
    userId: uuidv4(),
    name: "aaa",
    email: "aaa@example.com",
    password: "aaaaa",
  },  {
    userId: uuidv4(),
    email: "bbb@example.com",
    password: "bbbbb",
  },  {
    userId: uuidv4(),
    email: "ccc@example.com",
    password: "ccccc",
  },  {
    userId: uuidv4(),
    name: "ddd",
    email: "ddd@example.com",
    password: "ddddd",
  }
];

const licenses = [
  {
    licenseId: uuidv4(),
    category: "AWS",
    licenseName: "クラウドプラクティショナー"
  }
]


const tasks = [
  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "WEB1章学ぶ",
    contents: "動画視聴",
    template: true,
  },  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "WEB1章解く",
    contents: "過去問解く",
    template: true,
  },  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "WEB2章学ぶ",
    contents: "動画視聴",
    template: true,
  },  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "WEB2章解く",
    contents: "過去問解く",
    template: true,
  },  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "本1章解く",
    contents: "はじめに",
    template: false,
  }
]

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
        console.log(`✅ ユーザー追加: ${user.name || user.email} (ID: ${user.userId})`);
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

      console.log("\n--- 全てのダミーデータ投入が完了しました！ ---");

  } catch (error) {
    console.error("\n--- エラーが発生しました ---");
    console.error("エラー:", error);
    console.error("データ投入が中断された可能性があります。");
  }
}

// スクリプト実行
seedData();
