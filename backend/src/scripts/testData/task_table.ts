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
  },
  {
  taskId: uuidv4(),
  licenseId: licenses[1].licenseId,
  taskName: "1章確認テスト",
  contents: "小テスト",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[1].licenseId,
  taskName: "Ping実習",
  contents: "実習",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[1].licenseId,
  taskName: "トポロジ図作成練習",
  contents: "ネットワーク構成図を書く",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[1].licenseId,
  taskName: "OSI参照モデル整理",
  contents: "各層の役割をまとめる",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[1].licenseId,
  taskName: "NATの仕組み学ぶ",
  contents: "教材を読む",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[2].licenseId,
  taskName: "過去問1章解く",
  contents: "過去問に取り組む",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[2].licenseId,
  taskName: "スパニングツリー理解",
  contents: "図解で整理",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[2].licenseId,
  taskName: "DHCP設定演習",
  contents: "構築・検証",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[2].licenseId,
  taskName: "ACL設定練習",
  contents: "シミュレータで試す",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[2].licenseId,
  taskName: "BGPの基礎学ぶ",
  contents: "ルーティングの理解",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[3].licenseId,
  taskName: "英単語100覚える",
  contents: "単語帳で暗記",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[3].licenseId,
  taskName: "リスニングPart1練習",
  contents: "音声を聞いて練習",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[3].licenseId,
  taskName: "リーディングPart5解く",
  contents: "文法問題を解く",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[3].licenseId,
  taskName: "長文読解演習1",
  contents: "過去問の長文を読む",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[3].licenseId,
  taskName: "英作文添削受ける",
  contents: "英作文を提出・添削",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[4].licenseId,
  taskName: "ディクテーション練習",
  contents: "音声を書き起こし",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[4].licenseId,
  taskName: "単語テスト受ける",
  contents: "自作のテストで確認",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[4].licenseId,
  taskName: "文法問題集1章解く",
  contents: "文法ドリル",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[4].licenseId,
  taskName: "フレーズ練習",
  contents: "よく使う表現暗記",
  template: true,
},
{
  taskId: uuidv4(),
  licenseId: licenses[4].licenseId,
  taskName: "発音練習",
  contents: "音声教材で矯正",
  template: true,
},
]