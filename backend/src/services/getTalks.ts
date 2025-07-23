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
export async function getTalks(licenseId?: string, start?: number, end?: number): Promise<Talk[]> { // licenseIdは必須とする
  const command = new ScanCommand({
    TableName: TALK_TABLE_NAME,
    FilterExpression: "licenseId = :lid", 
    ExpressionAttributeValues: {
      ":lid": licenseId,
    },
  });


  try {
    const response = await docClient.send(command);
    // return response.Items
    // response.Items が存在し、かつ配列であることを確認
    if (response.Items && Array.isArray(response.Items)) {
      // 取得したタスクを time 属性（数値型を想定）で新しい順（降順）にソート
      // undefined の可能性も考慮して ?? 0 を使用
      const sortedItems = (response.Items as Talk[]).sort((a, b) => {
        const timeA = ensureValidDate(a.time, a.talkId);
        const timeB = ensureValidDate(b.time, b.talkId);        
        return timeB.getTime() - timeA.getTime(); // 降順ソート (新しい順)
      });
      // start と end の値が有効であることを確認し、必要に応じて調整
      // 配列のインデックスは0から始まるため、startとendを調整
      const startIndex = Math.max(0, start - 1); // 0未満にならないように調整
      const endIndex = Math.min(sortedItems.length, end); // 配列の長さを超えないように調整

      // もし start が end より大きいなど、不正な範囲の場合は空配列を返すか、エラーをスローする
      if (startIndex >= endIndex) {
        return []; // または throw new Error("Invalid range: start is greater than or equal to end.");
      }

      // slice メソッドで指定された範囲のアイテムを抽出
      const slicedItems = sortedItems.slice(startIndex, endIndex);

      return slicedItems;
    } else {
      return []; // Items がない場合は空の配列を返す
    }
  } catch (error) {
    console.error("DynamoDBからのタスク取得とソート中にエラーが発生しました:", error);
    // 元のエラー情報を保持したまま新しいエラーをスロー
    throw new Error("Failed to fetch and sort tasks from DynamoDB", { cause: error });
  }
}

/**
 * 渡された値が有効な Date オブジェクトであることを保証し、Date オブジェクトを返すヘルパー関数。
 * 無効な場合はエラーをスローする。
 * @param value 変換対象の値
 * @param talkId エラーメッセージに含めるための ID
 * @returns 変換された Date オブジェクト
 */
function ensureValidDate(value: any, talkId: string): Date {
  if (value === null || typeof value === 'undefined') {
    throw new Error(`Invalid time value for item ${talkId}: time is null or undefined.`);
  }

  const date = new Date(value);
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid time value for item ${talkId}: cannot parse "${value}" into a Date.`);
  }

  return date;
}