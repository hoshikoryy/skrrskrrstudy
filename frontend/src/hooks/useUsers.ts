import { useQuery } from "@tanstack/react-query";
import type { User } from "../types/user";

// API URLを環境変数から取得
const API_URL = import.meta.env.VITE_API_URL;

// ユーザー一覧を取得するAPIリクエスト関数
const fetchUsers = async (): Promise<User[]> => {
  const response = await fetch(`${API_URL}/users`);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
};

// ユーザー一覧を取得するカスタムフック
export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });
};
