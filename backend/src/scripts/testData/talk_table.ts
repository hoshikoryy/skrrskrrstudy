import { v4 as uuidv4 } from "uuid";
import { licenses } from "./license_table";
import { users } from "./user_table";

export const talks = [
  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    userId: users[0].userId,
    time: "2025-07-22T16:45:30+09:00",
    content: "AWS第１章の問題を教えてください！"
  },  {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    userId: users[1].userId,
    time: "2025-07-22T16:50:30+09:00",
    content: "私も知りたいです！"
  },    {
    talkId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    userId: users[2].userId,
    time: "2025-07-22T16:55:30+09:00",
    content: "教えてあげましょう。"
  }
]