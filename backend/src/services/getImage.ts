import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";
import { Image } from "../models/image";     // Task型の定義パスに合わせてください
import { docClient } from "../url";

// DynamoDBのテーブル名
const IMAGE_TABLE_NAME = "image_table"

export const getRandImage = async () => {
    try {
        // テーブルからすべてのアイテムをスキャンし、ページネーションを処理
        const scanCommand = new ScanCommand({
            TableName: IMAGE_TABLE_NAME,
        });
        const scanResult = await docClient.send(scanCommand);
        const partialItems = scanResult.Items || [];

        if (partialItems.length === 0) {
            return { statusCode: 404, body: JSON.stringify({ message: "No items found" }) };
        }

        // 2. 収集したアイテムの中からランダムに1つを選択
        const randomIndex = Math.floor(Math.random() * partialItems.length);
        const randomItem = partialItems[randomIndex];

        return randomItem;

    } catch (error) {
        console.error("ランダムなアイテムの取得に失敗しました:", error);
        return {
            statusCode: 500,
            body: JSON.stringify({ message: "ランダムなアイテムの取得に失敗しました。" }),
        };
    }
};


