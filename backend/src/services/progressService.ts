import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  UpdateCommand
} from "@aws-sdk/lib-dynamodb";
import { docClient } from "../url";

const PROGRESS_TABLE_NAME = "progress_table";

export async function updateProgressCompleted(progressId: string, completed: boolean): Promise<void> {
  try {
    const command = new UpdateCommand({
      TableName: PROGRESS_TABLE_NAME,
      Key: { progressId },
      UpdateExpression: "SET completed = :completed",
      ExpressionAttributeValues: {
        ":completed": completed,  // booleanをそのままセット
      },
    });

    await docClient.send(command);
  } catch (error) {
    console.error("DynamoDB update error:", error);
    throw new Error("Failed to update progress");
  }
}