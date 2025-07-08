import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

// DynamoDBクライアントの初期化（ローカル用）
const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  endpoint: "http://localhost:8000",
});

const docClient = DynamoDBDocumentClient.from(dbClient);

// ダミーユーザーデータ
const users = [
  {
    userId: uuidv4(),
    name: "hoshikory",
    email: "taro.yamada@example.com",
    createdAt: new Date().toISOString(),
  },
  {
    userId: uuidv4(),
    name: "佐藤 花子",
    email: "hanako.sato@example.com",
    createdAt: new Date().toISOString(),
  },
  {
    userId: uuidv4(),
    name: "鈴木 一郎",
    email: "ichiro.suzuki@example.com",
    createdAt: new Date().toISOString(),
  },
  {
    userId: uuidv4(),
    name: "田中 優子",
    email: "yuko.tanaka@example.com",
    createdAt: new Date().toISOString(),
  },
  {
    userId: uuidv4(),
    name: "伊藤 健太",
    email: "kenta.ito@example.com",
    createdAt: new Date().toISOString(),
  },
];

// メイン処理
async function seedData() {
  console.log("ダミーデータを投入しています...");

  try {
    // 各ユーザーをDynamoDBに登録
    for (const user of users) {
      const command = new PutCommand({
        TableName: "users-table",
        Item: user,
      });

      await docClient.send(command);
      console.log(`ユーザー追加: ${user.name} (${user.userId})`);
    }

    console.log("データ投入完了！");
  } catch (error) {
    console.error("エラー:", error);
  }
}

// スクリプト実行
seedData();
