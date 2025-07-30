import {
  ScanCommand,
  BatchGetCommand,
  GetCommand,
} from "@aws-sdk/lib-dynamodb";
import { Task } from "../models/task";
import { docClient } from "../url";

const TASK_TABLE_NAME = "task_table";
const PROGRESS_TABLE_NAME = "progress_table";
const LICENSE_TABLE_NAME = "license_table";

interface UserTaskProgress {
  taskName: string;
  contents: string;
  licenseName: string;
  completed: boolean;
  progressId: string;
}

export async function AllUserTasks(
  userId: string
): Promise<UserTaskProgress[]> {
  // 1️⃣ ProgressからtaskId, completed, progressId を取得
  const progressResp = await docClient.send(
    new ScanCommand({
      TableName: PROGRESS_TABLE_NAME,
      FilterExpression: "userId = :uid",
      ExpressionAttributeValues: { ":uid": userId },
      ProjectionExpression: "taskId, completed, progressId", // ← progressId を追加
    })
  );
  const progresses = progressResp.Items ?? [];
  const taskIdList = progresses.map((p) => p.taskId).filter(Boolean);

  if (!taskIdList.length) {
    return [];
  }

  // 2️⃣ task_tableから taskName, contents, licenseIdを取得
  const batchTasks = await docClient.send(
    new BatchGetCommand({
      RequestItems: {
        [TASK_TABLE_NAME]: {
          Keys: taskIdList.map((id) => ({ taskId: id })),
          ProjectionExpression: "taskId, licenseId, taskName, contents, taskOrder",
        },
      },
    })
  );
  const _tasks = batchTasks.Responses?.[TASK_TABLE_NAME] ?? [];
  const tasks = [..._tasks].sort((a, b) => a.taskOrder - b.taskOrder);
// products は変更されず、sortedProducts にソートされた結果が入る

  // 3️⃣ license_tableからlicenseNameを取得しつつ、結果を構築
  const result: UserTaskProgress[] = [];
  for (const task of tasks) {
    const licRes = await docClient.send(
      new GetCommand({
        TableName: LICENSE_TABLE_NAME,
        Key: { licenseId: task.licenseId },
        ProjectionExpression: "licenseName",
      })
    );
    console.log(task.taskOrder)
    const licenseName = licRes.Item?.licenseName || "";

    const prog = progresses.find((p) => p.taskId === task.taskId);

    // 4️⃣ 完成形に progressId を追加
    result.push({
      licenseName,
      taskName: task.taskName,
      contents: task.contents,
      completed: Boolean(prog?.completed),
      progressId: prog?.progressId ?? "", // ← progressId を追加
    });
  }

  return result;
}
