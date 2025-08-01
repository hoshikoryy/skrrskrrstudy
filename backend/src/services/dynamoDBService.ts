import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { User } from "../models/user";
import { License } from "../models/license"; // License型の定義パスに合わせてください
import { Task } from "../models/task";     // Task型の定義パスに合わせてください
import { Progress } from "../models/progress";
import { Studying } from "../models/studying";
import { Talk } from "../models/talk";
import { Image } from "../models/image";
import { docClient } from "../url";
// DynamoDBのテーブル名
const USER_TABLE_NAME = "user_table";
const LICENSE_TABLE_NAME ="license_table"
const TASK_TABLE_NAME = "task_table"
const PROGRESS_TABLE_NAME = "progress_table"
const STUDYING_TABLE_NAME = "studying_table"
const TALK_TABLE_NAME = "talk_table"
const IMAGE_TABLE_NAME = "image_table"

/**
 * すべてのユーザーを取得する
 */
export async function getAllUsers(){
  const command = new ScanCommand({
    TableName: USER_TABLE_NAME, // 定数を使用
    ProjectionExpression: "userId, department, expert, userName, content, imageURL"
  });

  try {
    const response = await docClient.send(command);
    // 取得したアイテムをUser[]型としてアサーションし、null/undefinedの場合は空配列を返す
    return (response.Items) || [];
  } catch (error) {
    // 内部エラー（cause）を含めて新しいエラーをスロー
    console.log("Error fetching users from DynamoDB:", error);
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


/**
 * すべてのトークを取得する
 * @returns DynamoDBから取得したタスクオブジェクトの配列、または空の配列
 * @throws Error DynamoDBからのタスク取得に失敗した場合
 */
export async function getAllTalks(): Promise<Talk[]> {
  const command = new ScanCommand({
    TableName: TALK_TABLE_NAME, // タスクテーブル名を使用
  });

  try {
    const response = await docClient.send(command);
    return (response.Items as Talk[]) || []; // Task[]としてアサーション
  } catch (error) {
    throw new Error("Failed to fetch tasks from DynamoDB", { cause: error });
  }
}


/**
 * すべてのタスクを取得する
 * @returns DynamoDBから取得したタスクオブジェクトの配列、または空の配列
 * @throws Error DynamoDBからのタスク取得に失敗した場合
 */
export async function getAllImages(): Promise<Image[]> {
  const command = new ScanCommand({
    TableName: IMAGE_TABLE_NAME, // タスクテーブル名を使用
  });

  try {
    const response = await docClient.send(command);
    return (response.Items as Image[]) || []; // Task[]としてアサーション
  } catch (error) {
    throw new Error("Failed to fetch tasks from DynamoDB", { cause: error });
  }
}
