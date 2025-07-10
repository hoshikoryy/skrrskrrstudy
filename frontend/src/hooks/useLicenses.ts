import { useQuery } from "@tanstack/react-query";
import type { License } from "../types/license";

// API URLを環境変数から取得
const API_URL = import.meta.env.VITE_API_URL;

// ユーザー一覧を取得するAPIリクエスト関数
const fetchLicenses = async (): Promise<License[]> => {
  const response = await fetch(`${API_URL}/licenses`);

  if (!response.ok) {
    throw new Error("Failed to fetch licenses");
  }

  return response.json();
};

// ユーザー一覧を取得するカスタムフック
export const uselicenses = () => {
  return useQuery({
    queryKey: ["licenses"],
    queryFn: fetchLicenses,
  });
};
