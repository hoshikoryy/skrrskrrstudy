import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from 'uuid'; // 新しいタスクIDを生成するために使用
// import { License } from "../models/license"; // License型の定義パスに合わせてください
import { Progress } from "../models/progress";     // Task型の定義パスに合わせてください
import { getTemplateTasks } from "./makeTemplateTask"
import { docClient } from "../url";
import { DeleteCommand } from "@aws-sdk/lib-dynamodb";

// DynamoDBのテーブル名
// const LICENSE_TABLE_NAME ="license_table"
const TASK_TABLE_NAME = "task_table"
const PROGRESS_TABLE_NAME = "progress_table"
const STUDYING_TABLE_NAME = "studying_table"


/**
 * DynamoDBから指定されたuserIdのアイテムを削除します。
 * @param {string} userId - 削除対象のユーザーID。
 * @returns {Promise<{statusCode: number, body: string}>} レスポンスオブジェクト。
 */
export const userReset = async (userId: string) => {
  // 1. ScanCommand で progressId を含むアイテムを検索
  const scanCommand1 = new ScanCommand({
    TableName: PROGRESS_TABLE_NAME,
    FilterExpression: "userId = :userIdVal", // userId が特定の値に一致するアイテムをフィルタ
    ExpressionAttributeValues: {
      ":userIdVal": userId,
    },
    ProjectionExpression: "progressId", // progressId だけを取得
  });
  const scanCommand2 = new ScanCommand({
    TableName: STUDYING_TABLE_NAME,
    FilterExpression: "userId = :userIdVal", // userId が特定の値に一致するアイテムをフィルタ
    ExpressionAttributeValues: {
      ":userIdVal": userId,
    },
    ProjectionExpression: "studyingId", // progressId だけを取得
  });

  try {
    const { Items: progressItems } = await docClient.send(scanCommand1);
    const { Items: studyingItems } = await docClient.send(scanCommand2);
    

    if ((!progressItems|| progressItems.length === 0) &&  (!studyingItems || studyingItems.length === 0)) {
      console.log(`userId ${userId} に対応する進捗アイテムは見つかりませんでした。`);
      return("userIdに対応する進捗アイテムは見つかりませんでした。")
    }
    // 見つかったすべての progressId に対して DeleteCommand を発行
    if (!(!progressItems || progressItems.length === 0)) {
      for (const item of progressItems) {
        const progressIdToDelete = item.progressId;
        if (progressIdToDelete) {
          const deleteCommand = new DeleteCommand({
            TableName: PROGRESS_TABLE_NAME,
            Key: {
              progressId: progressIdToDelete,
            },
          });
          await docClient.send(deleteCommand);
          console.log(`progressId: ${progressIdToDelete} を削除しました。`);
        }
      }
      console.log(`userId ${userId} に対応するすべての進捗アイテムの削除を試行しました。`);
    }
    if (!(!studyingItems || studyingItems.length === 0)) {
      for (const item of studyingItems) {
        const studyingIdToDelete = item.studyingId;
        if (studyingIdToDelete) {
          const deleteCommand = new DeleteCommand({
            TableName: STUDYING_TABLE_NAME,
            Key: {
              studyingId: studyingIdToDelete,
            },
          });
          await docClient.send(deleteCommand);
          console.log(`studyingId: ${studyingIdToDelete} を削除しました。`);
        }
      }
      console.log(`userId ${userId} に対応するすべての資格アイテムの削除を試行しました。`);
    }
    return {
      statusCode: 200,
      body: JSON.stringify({
        message: `userId ${userId} に対応するすべての資格と進捗アイテムの削除を試行しました。`,
      }),
    };
  } catch (error) {
    console.error("アイテムの削除中にエラーが発生しました:", error);
    throw error;
  }
}
