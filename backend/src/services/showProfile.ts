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

    const licenseId = studying[0]
    console.log("study", studying);
    console.log("licenseId", licenseId);


    const licenseScanCommand = new ScanCommand({
      TableName: LICENSE_TABLE_NAME,
      FilterExpression: "licenseId = :lid",
      ExpressionAttributeValues: {
        ":lid": licenseId,
      },
      ProjectionExpression: "licenseName",
    });


    const [licenseResponse] = await Promise.all([
      docClient.send(licenseScanCommand),
    ]);

    const license = licenseResponse.Items || [];
    // abc = { user_p, license };
    // console.log(abc["license"])

    return { ...user_p[0], ...license[0] };
  } catch (error) {
    throw new Error("Failed to fetch profiles or licenses from DynamoDB", {
      cause: error,
    });
  }
}