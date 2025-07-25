import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from 'uuid'; // 新しいタスクIDを生成するために使用
// import { License } from "../models/license"; // License型の定義パスに合わせてください
import { Talk } from "../models/talk";     // Task型の定義パスに合わせてください
import { docClient } from "../url";


// DynamoDBのテーブル名
// const LICENSE_TABLE_NAME ="license_table"
const TALK_TABLE_NAME = "talk_table"

function formatToCustomISO(date) {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Months are 0-indexed
  const day = date.getDate().toString().padStart(2, '0');
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const seconds = date.getSeconds().toString().padStart(2, '0');

  // Get the timezone offset in minutes and convert to hours and minutes
  const offset = date.getTimezoneOffset(); // Returns offset in minutes from UTC
  const offsetHours = Math.floor(Math.abs(offset) / 60).toString().padStart(2, '0');
  const offsetMinutes = (Math.abs(offset) % 60).toString().padStart(2, '0');
  const offsetSign = offset > 0 ? '-' : '+'; // UTC-05:00 means offset is +300 minutes, so sign is '-'

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${offsetSign}${offsetHours}:${offsetMinutes}`;
}

export const uploadTalks = async (event: { licenseId?: string; userId?: string; content?: string }) => {
  const { licenseId, userId, content } = event;

  try {
    const now = new Date(); // Gets the current date and time
    const formattedDate = formatToCustomISO(now);
    console.log(formattedDate);
    // 新しいタスクIDを生成し、テンプレートフラグをfalseに設定してコピー
    const newTalk: Talk = {
        talkId: uuidv4(), // 新しいユニークなIDを生成
        licenseId: licenseId,
        userId: userId,
        time: formattedDate,
        content: content, 
    };
    console.log(newTalk)
    const putCommand = new PutCommand({
      TableName: TALK_TABLE_NAME, // タスクを追加する対象テーブル
      Item: newTalk, // 追加するタスクアイテム
    });

    try {
        await docClient.send(putCommand); // DynamoDBにタスクを書き込み
    } catch (error) {
        console.error(`トーク ${newTalk.talkId} を ${TALK_TABLE_NAME} に追加できませんでした:`, error);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: `$トークが ${TALK_TABLE_NAME} に正常に追加されました。`,
      }),
    };
  } catch (error) {
    console.error("Lambdaハンドラでエラーが発生しました:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "トークの処理に失敗しました。", error: (error as Error).message }),
    };
  }
};