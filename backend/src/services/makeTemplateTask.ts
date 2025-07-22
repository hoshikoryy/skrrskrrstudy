import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
// import { License } from "../models/license"; // License型の定義パスに合わせてください
import { Task } from "../models/task";     // Task型の定義パスに合わせてください

// 環境変数に応じて設定を切り替え
const isDevelopment = process.env.NODE_ENV === "development";

// DynamoDBクライアントの初期化
const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  // ...(isDevelopment && { endpoint: "http://localhost:8000" }),
});

const docClient = DynamoDBDocumentClient.from(dbClient);

// DynamoDBのテーブル名
// const LICENSE_TABLE_NAME ="license_table"
const TASK_TABLE_NAME = "task_table"

/**
 * すべてのタスクを取得する
 * @returns DynamoDBから取得したタスクオブジェクトの配列、または空の配列
 * @throws Error DynamoDBからのタスク取得に失敗した場合
 */
export async function getTemplateTasks(licenseId?: string): Promise<Task[]> {
  const command = new ScanCommand({
    TableName: TASK_TABLE_NAME,
    FilterExpression: "licenseId = :lid AND template = :tpl", // licenseIdとtemplateの両方でフィルタリング
    ExpressionAttributeValues: {
      ":lid": licenseId,
      ":tpl": true, // templateがtrueのものを指定
    },
  });

  try {
    const response = await docClient.send(command);
    // Scanは全件取得後にフィルタリングするため、大量データの場合はパフォーマンスに注意
    return (response.Items as Task[]) || []; 
  } catch (error) {
    console.error("Error fetching template tasks from DynamoDB:", error);
    throw new Error("Failed to fetch template tasks from DynamoDB", { cause: error });
  }
}