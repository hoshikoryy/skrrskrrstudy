import React, { useState, useEffect } from "react";
import { getLicenseId } from "../hooks/LicenseId";


const tasks = [
  fetch 
];

export default function TaskList() {
  const [loading, setLoading] = useState(false);
  const [resultMessage, setResultMessage] = useState("");
  const [licenseId, setLicenseId] = useState<string | null>(null);

  useEffect(() => {
    // 🔹 LicenseIdを取得してstateに保存
    const id = getLicenseId();
    setLicenseId(id);
  }, []);

  const handleRegister = async () => {
    const userId = "1291787a-3f52-4975-bfc6-40f64f007714";

    if (!licenseId) {
      setResultMessage("⚠️ 資格IDが取得できませんでした");
      return;
    }

    setLoading(true);
    setResultMessage("");

    try {
      // 🔹 ① POST /studying
      const response = await fetch("http://localhost:3000/studying", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userId, licenseId }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setResultMessage(`⚠️ 登録失敗: ${result.message}`);
        return;
      }

      // 🔹 ② GET /insert_P
      const insertPResponse = await fetch(
        `http://localhost:3000/insert_P?licenseId=${licenseId}&userId=${userId}`
      );

      if (!insertPResponse.ok) {
        setResultMessage("⚠️ insert_P 呼び出しに失敗しました");
        return;
      }

      const insertPResult = await insertPResponse.json();
      console.log("insert_P 結果:", insertPResult);

      setResultMessage(`✅ 登録成功: ID = ${result.data.studyingId}`);
    } catch (error) {
      console.error("通信エラー:", error);
      setResultMessage("⚠️ 通信エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800">
      <div className="bg-white dark:bg-gray-900 p-8 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6 border-b pb-2">
          タスク一覧
        </h1>
        <ul className="space-y-4 mb-6">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 rounded px-4 py-3"
            >
              {task.title}
            </li>
          ))}
        </ul>

        {/* 登録ボタン */}
        <div className="text-center">
          <button
            onClick={handleRegister}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded shadow transition-colors disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "登録中..." : "登録"}
          </button>
          {resultMessage && (
            <p className="mt-4 text-sm text-gray-700 dark:text-gray-300">
              {resultMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
