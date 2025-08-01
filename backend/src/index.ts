import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { handle } from "hono/aws-lambda";
import { cors } from "hono/cors";
import { getAllTalks, getAllUsers } from "./services/dynamoDBService";
import { getAllLicenses } from "./services/dynamoDBService";
import { getAllTasks } from "./services/dynamoDBService";
import { getAllStudying } from "./services/dynamoDBService";
import { getAllProgress } from "./services/dynamoDBService";
import { getAllImages } from "./services/dynamoDBService";
import { insertProgress } from "./services/insertProgress";
import { getTemplateTasks } from "./services/makeTemplateTask";
import { getUserByEmail } from "./services/confirmUser";
import { getTalks } from "./services/getTalks";
// userId確認
import { insertStudying } from "./services/insertStudying";
// StudyingTableへのデータ追加用
import { updateProgressCompleted } from "./services/progressService";
// updateProgressCompleted
import { updateProfile, UpdateProfileInput } from "./services/updateProfile";
// updateProfile
import { showProfile } from "./services/showProfile";
import { serve } from "@hono/node-server";
import { Youch } from "youch";
import { consola } from "consola";
import { uploadTalks } from "./services/uploadTalks";
import { AllUserTasks } from "./services/allusertasks";
import { getRandImage } from "./services/getImage";
import { userReset } from "./services/userReset";

consola.wrapConsole();

const IN_DEV = process.env.NODE_ENV === "development";
const app = new Hono();

// CORSミドルウェアを適用(開発環境のみ。AWS環境では、API GatewayでCORSを設定する)
if (IN_DEV) {
  app.use("*", cors());
}

// ルートパスのハンドラ
app.get("/", (c) => {
  return c.json({ message: "Training User API is running!" });
});

// 確認用エンドポイント一覧
// app.get("/users", async (c) => {
//   const users = await getAllUsers();
//   return c.json(users);
// });
app.get("/licenses", async (c) => {
  const licenses = await getAllLicenses();
  return c.json(licenses);
});
app.get("/tasks", async (c) => {
  const tasks = await getAllTasks();
  return c.json(tasks);
});
app.get("/progress", async (c) => {
  const tasks = await getAllProgress();
  return c.json(tasks);
});
app.get("/studying", async (c) => {
  const studys = await getAllStudying();
  return c.json(studys);
});
app.get("/talks", async (c) => {
  const talks = await getAllTalks();
  return c.json(talks);
});
app.get("/images", async (c) => {
  const images = await getAllImages();
  return c.json(images);
});

app.get("/templates", async (c) => {
  // 例http://localhost:3000/templates?lisenceId=現在のAWSのIDで試す
  const licenseId = c.req.query("lisenceId")
  const tasks = await getTemplateTasks(licenseId);
  return c.json(tasks);
});

app.get("/insert_P", async (c) => {
  // 例: http://localhost:3000/insert_P?lisenceId=AWSのID&userId=該当userのID
  const licenseId = c.req.query("lisenceId")
  const userId = c.req.query("userId")
  const result = await insertProgress({ licenseId: licenseId, userId: userId });
  return c.json(result);
});

app.post("/login", async (c) => {
  try {
    const { email, password } = await c.req.json();

    if (!email || !password) {
      return c.json({ success: false, message: "メールアドレスとパスワードは必須です。" }, 400);
    }

    const user = await getUserByEmail(email);

    if (!user) {
      return c.json({ success: false, message: "ユーザーが見つかりません。" }, 404);
    }

    if (user.password !== password) {
      return c.json({ success: false, message: "パスワードが違います。" }, 401);
    }

    return c.json({ success: true, message: "ログイン成功", user: { userId: user.userId, email: user.email } });
  } catch (error) {
    console.error(error);
    return c.json({ success: false, message: "サーバーエラー" }, 500);
  }
});

app.post("/studying", async (c) => {
  try {
    const { userId, licenseId } = await c.req.json();

    if (!userId || !licenseId) {
      return c.json({ success: false, message: "userIdとlicenseIdは必須です。" }, 400);
    }

    const result = await insertStudying({ userId, licenseId });
    return c.json({ success: true, message: "挿入成功", data: result });
  } catch (error) {
    console.error("Error inserting studying:", error);
    return c.json({ success: false, message: "挿入に失敗しました。" }, 500);
  }
});

app.put("/progress/update", async (c) => {
  const body = await c.req.json();
  const { progressId, completed } = body;

  if (!progressId || typeof completed !== "boolean") {
    return c.json({ error: "Invalid input" }, 400);
  }

  try {
    await updateProgressCompleted(progressId, completed);
    return c.json({ message: "Progress updated successfully" });
  } catch (err) {
    console.error("Update error:", err);
    return c.json({ error: "Failed to update progress" }, 500);
  }
});

app.get("/comunityTalk", async (c) => {
  // http://localhost:3000/comunityTalk?lisenceId=AWSのID&start=1&end=3
  const licenseId = c.req.query("lisenceId")
  const start = c.req.query("start")
  const end = c.req.query("end")
  const result = await getTalks(licenseId, start, end );
  return c.json(result);
});

app.get("/getUserData", async (c) => {
  const userId = c.req.query("userId"); // または c.req.query().userId;

  if (!userId) {
    return c.json({ error: "userId is required" }, 400);
  }

  try {
    const result = await showProfile(userId);
    return c.json(result);
    // return c.json(result);
  } catch (error) {
    console.error(error);
    return c.json({ error: "Failed to fetch user or license data" }, 500);
  }
});

app.put("/updateProfile", async (c) => {
  try {
    const body = await c.req.json();
    const { userId, department, expert, userName, content } = body;

    if (!userId) {
      return c.json({ success: false, message: "userIdは必須です。" }, 400);
    }

    const input: UpdateProfileInput = { userId };
    if (department !== undefined) input.department = department;
    if (expert !== undefined) input.expert = expert;
    if (userName !== undefined) input.userName = userName;
    if (content !== undefined) input.content = content;

    // 更新対象がない（userIdのみ）場合
    if (Object.keys(input).length === 1) {
      return c.json({ success: false, message: "更新対象のフィールドがありません。" }, 400);
    }

    const updated = await updateProfile(input);
    return c.json({ success: true, message: "プロフィールを更新しました。", data: updated });
  } catch (err) {
    console.error("updateProfile error:", err);
    return c.json({ success: false, message: "プロフィール更新に失敗しました。" }, 500);
  }
});


app.post("/getUserData", async (c) => {
  const { userId } = await c.req.json();

  if (!userId) {
    return c.json({ error: "userId is required" }, 400);
  }

  try {
    const result = await showProfile(userId);
    return c.json(result);
  } catch (error) {
    console.error(error);
    return c.json({ error: "Failed to fetch user data" }, 500);
  }
});

app.get("/uploadTalks", async (c) => {
  // http://localhost:3000/uploadTalk?lisenceId=AWSのID&userId=1a1a&content=内容
  const licenseId = c.req.query("lisenceId")
  const userId = c.req.query("userId")
  const content = c.req.query("content")
  console.log(licenseId)
  console.log(userId)
  console.log(content)
  const result = await uploadTalks({licenseId, userId, content });
  return c.json(result);
});

app.get("/usertasks", async (c) =>{
  const userId = c.req.query("userId");

  if (!userId) {
    return c.json({ error: "userId is required" }, 400);
  }

  try {
    const result = await AllUserTasks(userId);
    return c.json(result);
  } catch (error) {
    console.error(error);
    return c.json({ error: "Failed to fetch user or license data" }, 500);
  }
});


app.get("/randImage", async (c) => {
  // 例http://localhost:3000/randImage
  const images = await getRandImage();
  return c.json(images);
});

app.get("/userReset", async (c) => {
  // 例http://localhost:3000/userReset?userId=ログイン中のユーザーID
  const userId = c.req.query("userId")
  const result = await userReset(userId);
  return c.json(result);
});

// エラーが発生した場合のハンドラ（）
app.onError(async (error, c) => {
  if (error instanceof HTTPException) {
    return error.getResponse();
  }
  let message: string;
  if (IN_DEV) {
    const youch = new Youch();
    message = (await youch.toANSI(error)).replace(/^\n/, "");
  } else {
    message = error.message || error.name || "Internal Server Error";
  }
  console.error(message);
  return c.json({ error: error.message }, 500);
});



// AWS Lambda用ハンドラ
export const handler = handle(app);

// 開発環境でのスタンドアロン実行のためのコード
if (IN_DEV) {
  const port = 3000;
  console.log(`Server is running on http://localhost:${port}`);

  serve({
    fetch: app.fetch,
    port: port,
  });
}
