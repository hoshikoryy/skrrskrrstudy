import { v4 as uuidv4 } from "uuid";
import { licenses } from "./license_table";

export const tasks = [
  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "WEB1章学ぶ",
    contents: "動画視聴",
    template: true,
  },  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "WEB1章解く",
    contents: "過去問解く",
    template: true,
  },  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "WEB2章学ぶ",
    contents: "動画視聴",
    template: true,
  },  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "WEB2章解く",
    contents: "過去問解く",
    template: true,
  },  {
    taskId: uuidv4(),
    licenseId: licenses[0].licenseId, // これはlicensesのデータを参照
    taskName: "本1章解く",
    contents: "はじめに",
    template: false,
  }
]