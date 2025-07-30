import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const isLocal = process.env.NODE_ENV === "development" || process.env.NODE_ENV === "test";

const endpoint = isLocal
  ? "http://localhost:8000"
  : "https://dynamodb.ap-northeast-1.amazonaws.com"; // 本番環境のDynamoDBエンドポイント


const client = new DynamoDBClient({
  region: "ap-northeast-1",
  endpoint,
});

export const docClient = DynamoDBDocumentClient.from(client);
