import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { User } from "../models/user";
import { License } from "../models/license"; // License型の定義パスに合わせてください
import { Task } from "../models/task";     // Task型の定義パスに合わせてください
import { Progress } from "../models/progress";
import { Studying } from "../models/studying";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";
// 環境変数に応じて設定を切り替え
const isDevelopment = process.env.NODE_ENV === "development";

// DynamoDBクライアントの初期化
const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
   ...(isDevelopment && { endpoint: "http://localhost:8000" }),
});

const docClient = DynamoDBDocumentClient.from(dbClient);

// DynamoDBのテーブル名
const USER_TABLE_NAME = "user_table";
const LICENSE_TABLE_NAME ="license_table"
const TASK_TABLE_NAME = "task_table"
const PROGRESS_TABLE_NAME = "progress_table"
const STUDYING_TABLE_NAME = "studying_table"

/**
 * すべてのユーザーを取得する
 */
export async function getAllUsers(): Promise<User[]> {
  const command = new ScanCommand({
    TableName: USER_TABLE_NAME, // 定数を使用
  });

  try {
    const response = await docClient.send(command);
    // 取得したアイテムをUser[]型としてアサーションし、null/undefinedの場合は空配列を返す
    return (response.Items as User[]) || [];
  } catch (error) {
    // 内部エラー（cause）を含めて新しいエラーをスロー
    throw new Error("Failed to fetch users from DynamoDB", { cause: error });
  }
}



/**
 * すべてのライセンスを取得する
 * @returns DynamoDBから取得したライセンスオブジェクトの配列、または空の配列
 * @throws Error DynamoDBからのライセンス取得に失敗した場合
 */
export async function getAllLicenses(): Promise<License[]> {
  const command = new ScanCommand({
    TableName: LICENSE_TABLE_NAME, // ライセンステーブル名を使用
  });

  try {
    const response = await docClient.send(command);
    return (response.Items as License[]) || []; // License[]としてアサーション
  } catch (error) {
    throw new Error("Failed to fetch licenses from DynamoDB", { cause: error });
  }
}

/**
 * すべてのタスクを取得する
 * @returns DynamoDBから取得したタスクオブジェクトの配列、または空の配列
 * @throws Error DynamoDBからのタスク取得に失敗した場合
 */
export async function getAllTasks(): Promise<Task[]> {
  const command = new ScanCommand({
    TableName: TASK_TABLE_NAME, // タスクテーブル名を使用
  });

  try {
    const response = await docClient.send(command);
    return (response.Items as Task[]) || []; // Task[]としてアサーション
  } catch (error) {
    throw new Error("Failed to fetch tasks from DynamoDB", { cause: error });
  }
}


/**
 * すべての進行中タスクを取得する
 * @returns DynamoDBから取得したタスクオブジェクトの配列、または空の配列
 * @throws Error DynamoDBからのタスク取得に失敗した場合
 */
export async function getAllProgress(): Promise<Progress[]> {
  const command = new ScanCommand({
    TableName: PROGRESS_TABLE_NAME, // タスクテーブル名を使用
  });

  try {
    const response = await docClient.send(command);
    return (response.Items as Progress[]) || []; // Task[]としてアサーション
  } catch (error) {
    throw new Error("Failed to fetch tasks from DynamoDB", { cause: error });
  }
}

/**
 * すべての進行中タスクを取得する
 * @returns DynamoDBから取得したタスクオブジェクトの配列、または空の配列
 * @throws Error DynamoDBからのタスク取得に失敗した場合
 */
export async function getAllStudying(): Promise<Studying[]> {
  const command = new ScanCommand({
    TableName: STUDYING_TABLE_NAME, // タスクテーブル名を使用
  });

  try {
    const response = await docClient.send(command);
    return (response.Items as Studying[]) || []; // Task[]としてアサーション
  } catch (error) {
    throw new Error("Failed to fetch tasks from DynamoDB", { cause: error });
  }
}

/** プロフィール情報を取得する */
export async function showProfile(
  userId: string
): Promise<{ user: User[]; studying: Studying[] }> {
  const userCommand = new QueryCommand({
    TableName: USER_TABLE_NAME,
    KeyConditionExpression: "userId = :uid",
    ExpressionAttributeValues: {
      ":uid": userId,
    },
    ProjectionExpression: "department, expert, userName, content, imageURL",
  });

  const studyingScanCommand = new ScanCommand({
    TableName: STUDYING_TABLE_NAME,
    FilterExpression: "userId = :uid",
    ExpressionAttributeValues: {
      ":uid": userId,
    },
    ProjectionExpression: "licenseId, passed",
  });

  

  try {
    const [userResponse, studyingResponse] = await Promise.all([
      docClient.send(userCommand),
      docClient.send(studyingScanCommand),
    ]);

    const user_p = (userResponse.Items) || [];
    const items = studyingResponse.Items || [];

    const studying = items
      .filter((item) => {
        const passed = item.passed?.BOOL ?? item.passed;
        return passed === false;
      })
      .map((item) => {
        const licenseId = item.licenseId?.S ?? item.licenseId ?? null;
        return licenseId;
      });

    const licenseId = studying

    const licenseScanCommand = new ScanCommand({
    TableName: LICENSE_TABLE_NAME,
    FilterExpression: "licenseId = :lid",
    ExpressionAttributeValues: {
      ":lid": licenseId,
    },
    ProjectionExpression: "licenseName",
  });

  console.log("licenseId", licenseId);

  const [licenseResponse] = await Promise.all([
      docClient.send(licenseScanCommand),
    ]);

    const license = licenseResponse.Items || [];



    return { user_p, license };
  } catch (error) {
    throw new Error("Failed to fetch profiles or licenses from DynamoDB", {
      cause: error,
    });
  }
}
