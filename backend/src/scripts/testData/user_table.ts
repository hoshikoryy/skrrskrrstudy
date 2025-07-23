import { v4 as uuidv4 } from "uuid";

export const users = [
  {
    userId: uuidv4(),
    email: "aaa@example.com",
    password: "aaaaa",
    department: "null",
    expert: "null",
    userName: "null",
    content: "null",
    imageURL: "https://x.gd/Qtv4E",
  },  {
    userId: uuidv4(),
    email: "bbb@example.com",
    password: "bbbbb",
    department: "開発",
    expert: "AWS",
    userName: "Bさん",
    content: "頑張ります！",
    imageURL: "https://x.gd/u5Mqa",
  },  {
    userId: uuidv4(),
    email: "ccc@example.com",
    password: "ccccc",
    department: "人事",
    expert: "簿記",
    userName: "Cさん",
    content: "皆さんで頑張りましょう！",
    imageURL: "https://x.gd/Yon08",
  },  {
    userId: uuidv4(),
    email: "ddd@example.com",
    password: "ddddd",
    department: "営業",
    expert: "ネットワーク全般",
    userName: "Dさん",
    content: "資格勉強頑張っていますー",
    imageURL: "https://x.gd/3i0lD",
  }
];