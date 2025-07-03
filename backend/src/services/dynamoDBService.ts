import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { User } from "../models/user";

// 環境変数に応じて設定を切り替え
const isDevelopment = process.env.NODE_ENV === "development";

// DynamoDBクライアントの初期化
const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  ...(isDevelopment && { endpoint: "http://localhost:8000" }),
});

const docClient = DynamoDBDocumentClient.from(dbClient);

// DynamoDBのテーブル名
const TABLE_NAME = "users-table";

/**
 * すべてのユーザーを取得する
 */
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
