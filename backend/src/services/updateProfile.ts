// =============================================
// services/updateProfile.ts
// =============================================
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand, UpdateCommandInput } from "@aws-sdk/lib-dynamodb";

// ローカルDynamoDBのエンドポイントを環境変数から取得（なければlocalhost:8000）
const REGION = process.env.AWS_REGION || process.env.AWS_DEFAULT_REGION || "ap-northeast-1";
const DYNAMODB_LOCAL_ENDPOINT = process.env.DYNAMODB_LOCAL_ENDPOINT || "http://localhost:8000";

const client = new DynamoDBClient({
  region: REGION,
  endpoint: DYNAMODB_LOCAL_ENDPOINT,
});
const docClient = DynamoDBDocumentClient.from(client);

export const USER_TABLE_NAME = process.env.USER_TABLE_NAME || "user_table";

export interface User {
  userId: string;
  email: string;
  password: string;
  department: string;
  expert: string;
  userName: string;
  content: string;
  imageURL: string;
}

export interface UpdateProfileInput {
  userId: string;
  department?: string;
  expert?: string;
  userName?: string;
  content?: string;
  imageURL?: string;
}

export interface UpdateProfileOutput {
  updated?: User;
  raw?: unknown;
}

/**
 * Update selected mutable profile fields for a user.
 * - Only updates the attributes that are actually provided (not undefined).
 * - Uses a ConditionExpression to ensure the user exists.
 * - Returns the updated item (ALL_NEW).
 */
export async function updateProfile({
  userId,
  department,
  expert,
  userName,
  content,
  imageURL,
}: UpdateProfileInput): Promise<User> {
  const fields: Record<string, unknown> = {};
  if (department !== undefined) fields.department = department;
  if (expert !== undefined) fields.expert = expert;
  if (userName !== undefined) fields.userName = userName;
  if (content !== undefined) fields.content = content;
  if (imageURL !== undefined) fields.imageURL = imageURL;

  if (Object.keys(fields).length === 0) {
    throw new Error("No updatable fields provided.");
  }

  const ExpressionAttributeNames: Record<string, string> = {};
  const ExpressionAttributeValues: Record<string, unknown> = {};
  const setFragments: string[] = [];

  Object.entries(fields).forEach(([k, v], idx) => {
    const nameKey = `#k${idx}`;
    const valKey = `:v${idx}`;
    ExpressionAttributeNames[nameKey] = k;
    ExpressionAttributeValues[valKey] = v;
    setFragments.push(`${nameKey} = ${valKey}`);
  });

  const params: UpdateCommandInput = {
    TableName: USER_TABLE_NAME,
    Key: { userId },
    UpdateExpression: `SET ${setFragments.join(", ")}`,
    ExpressionAttributeNames,
    ExpressionAttributeValues,
    ConditionExpression: "attribute_exists(userId)",
    ReturnValues: "ALL_NEW",
  };

  const result = await docClient.send(new UpdateCommand(params));
  return result.Attributes as User;
}
