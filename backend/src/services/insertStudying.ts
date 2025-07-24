import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

const isDevelopment = process.env.NODE_ENV === "development";

const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  // ...(isDevelopment && { endpoint: "http://localhost:8000" }),
});

const docClient = DynamoDBDocumentClient.from(dbClient);

const STUDYING_TABLE_NAME = "studying_table";

interface InsertStudyingInput {
  userId: string;
  licenseId: string;
}

export async function insertStudying({ userId, licenseId }: InsertStudyingInput) {
  const studyingId = uuidv4(); // UUIDv4で一意なID生成
  const passed = false

  const item = {
    studyingId,
    userId,
    licenseId,
    passed,
  };

  const command = new PutCommand({
    TableName: STUDYING_TABLE_NAME,
    Item: item,
  });

  try {
    await docClient.send(command);
    return item;
  } catch (error) {
    console.error("Error inserting studying record:", error);
    throw new Error("DynamoDBへの挿入に失敗しました。", { cause: error });
  }
}
