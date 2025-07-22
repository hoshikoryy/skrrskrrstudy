import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

const isDevelopment = process.env.NODE_ENV === "development";

const dbClient = new DynamoDBClient({
  region: "ap-northeast-1",
  // ...(isDevelopment && { endpoint: "http://localhost:8000" }),
});

const docClient = DynamoDBDocumentClient.from(dbClient);

const USER_TABLE_NAME = "user_table";

export async function getUserByEmail(email: string): Promise<{ userId: string; email: string; password: string } | undefined> {
  const command = new ScanCommand({
    TableName: USER_TABLE_NAME,
    FilterExpression: "email = :email",
    ExpressionAttributeValues: {
      ":email": email,
    },
    ProjectionExpression: "userId, email, password",
  });

  try {
    const response = await docClient.send(command);
    if (response.Items && response.Items.length > 0) {
      return response.Items[0] as { userId: string; email: string; password: string };
    }
    return undefined;
  } catch (error) {
    console.error("Error scanning user by email:", error);
    throw new Error("Failed to fetch user from DynamoDB", { cause: error });
  }
}
