import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { Talk } from "../models/talk";     // Task型の定義パスに合わせてください

// 環境変数に応じて設定を切り替え
const isDevelopment = process.env.NODE_ENV === "development";

// DynamoDBクライアントの初期化
const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  ...(isDevelopment && { endpoint: "http://localhost:8000" }),
});

const docClient = DynamoDBDocumentClient.from(dbClient);

// DynamoDBのテーブル名
const TALK_TABLE_NAME = "talk_table"


/**
 * 特定の licenseId に紐づくタスクを取得し、time属性が新しい順にソートして返す
 * @param licenseId フィルタリング対象のライセンスID
 * @param start オプション：開始時刻（Unixタイムスタンプなど）。指定された場合、小数部を切り捨てて使用。
 * @param end オプション：終了時刻（Unixタイムスタンプなど）。指定された場合、小数部を切り捨てて使用。
 * @returns DynamoDBから取得したタスクオブジェクトの配列（time属性でソート済み）、または空の配列
 * @throws Error DynamoDBからのタスク取得に失敗した場合
 */
export async function getTalks(licenseId: string, start?: number, end?: number): Promise<Task[]> { // licenseIdは必須とする
  // start と end のデフォルト値と Math.floor 適用
  // undefined または null の場合はデフォルト値を適用
  // Math.floor(undefined) を避けるため、?? 演算子で先にデフォルト値を確定させる
  const processedStart: number = Math.floor(start ?? 0); // start が undefined の場合は 0 をデフォルトとする
  const processedEnd: number = Math.floor(end ?? Number.MAX_SAFE_INTEGER); // end が undefined の場合は最大値をデフォルトとする

  const command = new ScanCommand({
    TableName: TALK_TABLE_NAME,
    FilterExpression: "licenseId = :lid", // licenseIdでフィルタリング
    ExpressionAttributeValues: {
      ":lid": licenseId,
    },
    // ScanCommand はソート順を指定できないため、ここでは何も指定しない
  });

  try {
    const response = await docClient.send(command);
    
    // response.Items が存在し、かつ配列であることを確認
    if (response.Items && Array.isArray(response.Items)) {
      // 取得したタスクを time 属性（数値型を想定）で新しい順（降順）にソート
      // undefined の可能性も考慮して ?? 0 を使用
      const sortedItems = (response.Items as Talk[]).sort((a, b) => {
        const timeA = a.time as number ?? 0;
        const timeB = b.time as number ?? 0;
        return timeB - timeA; // 降順ソート (新しい順)
      });
      return sortedItems;
    } else {
      return []; // Items がない場合は空の配列を返す
    }
  } catch (error) {
    console.error("DynamoDBからのタスク取得とソート中にエラーが発生しました:", error);
    // 元のエラー情報を保持したまま新しいエラーをスロー
    throw new Error("Failed to fetch and sort tasks from DynamoDB", { cause: error });
  }
}