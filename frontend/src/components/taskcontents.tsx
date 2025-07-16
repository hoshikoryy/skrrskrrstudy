import React, { useState, useEffect } from "react";

const tasks = [
  { id: 1, title: '買い物に行く' },
  { id: 2, title: 'Reactの勉強' },
  { id: 3, title: '運動する' },
];

export default function TaskList() {
  const [loading, setLoading] = useState(false);
  const [resultMessage, setResultMessage] = useState("");

  const handleRegister = async () => {
    const userId = "1291787a-3f52-4975-bfc6-40f64f007714";
    const licenseId = "3df873dc-ea08-4ead-9b5e-9816fb9fe2e4";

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

      // 🔹 ② 追加: GET /insert_P
      const insertPResponse = await fetch(
        `http://localhost:3000/insert_P?licenseId=1291787a-3f52-4975-bfc6-40f64f007714&userId=7cbe6de5-ff13-44ea-860e-9da6e00b6a0e`
      );

      if (!insertPResponse.ok) {
        setResultMessage("⚠️ insert_P 呼び出しに失敗しました");
        return;
      }

      const insertPResult = await insertPResponse.json(); // JSON を期待している場合
      console.log("insert_P 結果:", insertPResult);

      // 🔹 成功表示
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
