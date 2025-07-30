import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from 'uuid'; // 新しいタスクIDを生成するために使用
// import { License } from "../models/license"; // License型の定義パスに合わせてください
import { Progress } from "../models/progress";     // Task型の定義パスに合わせてください
import { getTemplateTasks } from "./makeTemplateTask"
import { docClient } from "../url";
import { getAllStudying, getAllStudying } from "./dynamoDBService";


// DynamoDBのテーブル名
// const LICENSE_TABLE_NAME ="license_table"
const TASK_TABLE_NAME = "task_table"
const PROGRESS_TABLE_NAME = "progress_table"


export const insertProgress = async (event: { licenseId?: string; userId?: string }) => {
  const { licenseId, userId } = event;

  // licenseIdが提供されていない場合、エラーとして返す
  if (!licenseId) {
    console.error("エラー: イベントでlicenseIdが提供されていません。");
    return {
      statusCode: 400, // Bad Request
      body: JSON.stringify({ message: "エラー: licenseIdは必須です。" }),
    };
  }

  try {
    const allStudying = await getAllStudying();
        
    for (const row of allStudying) {
      if (row["userId"] === userId && row["licenseId"] === licenseId) {
        return {
          statusCode: 500,
          body: JSON.stringify({ message: "既に資格を登録済みです。"}),
        };
      }
    }
    // テンプレートタスクを取得
    const templateTasks = await getTemplateTasks(licenseId);

    if (templateTasks.length === 0) {
      console.log(`licenseId: ${licenseId || '全て'} に対応するテンプレートタスクは見つかりませんでした。`);
      return {
        statusCode: 500,
        body: JSON.stringify({ message: "追加するテンプレートタスクが見つかりませんでした。", addedCount: 0 }),
      };
    }

    let addedCount = 0; // 追加されたタスクの数
    const errors: any[] = []; // エラーが発生したタスクのリスト

    // 取得した各テンプレートタスクを対象テーブルに追加
    for (const task of templateTasks) {
      // 新しいタスクIDを生成し、テンプレートフラグをfalseに設定してコピー
      const newTask: Progress = {
        progressId: uuidv4(), // 新しいユニークなIDを生成
        userId: userId,
        taskId: task.taskId,
        completed: false, // これはテンプレートではなくなったことを示す
      };

      const putCommand = new PutCommand({
        TableName: PROGRESS_TABLE_NAME, // タスクを追加する対象テーブル
        Item: newTask, // 追加するタスクアイテム
      });

      try {
        await docClient.send(putCommand); // DynamoDBにタスクを書き込み
        addedCount++;
      } catch (error) {
        console.error(`タスク ${task.taskId} を ${PROGRESS_TABLE_NAME} に追加できませんでした:`, error);
        errors.push({ taskId: task.taskId, error: (error as Error).message });
      }
    }

    console.log(`${addedCount} 個のタスクが ${PROGRESS_TABLE_NAME} に正常に追加されました。`);
    if (errors.length > 0) {
      console.warn(`タスク追加中に ${errors.length} 個のエラーが発生しました。`);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: `${addedCount} 個のタスクが ${PROGRESS_TABLE_NAME} に正常に追加されました。`,
        addedCount: addedCount,
        errors: errors,
      }),
    };
  } catch (error) {
    console.error("Lambdaハンドラでエラーが発生しました:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "タスクの処理に失敗しました。", error: (error as Error).message }),
    };
  }
};