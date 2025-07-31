import { useState, useEffect } from "react";
import { getUserId } from "../hooks/userId";
import { getLicenseId } from "../hooks/LicenseId";
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from "../types/url";

interface Task {
  taskName: string;
  contents: string;
  template: boolean;
  taskOrder?: number;
}

export default function RegisterAndTaskList() {
  const [loading, setLoading] = useState(false);
  const [resultMessage, setResultMessage] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchTasks = async (licenseId: string) => {
    try {
      const res = await fetch(`${BASE_URL}/templates?lisenceId=${licenseId}`);
      if (!res.ok) throw new Error("タスクの取得に失敗しました");
      const data = await res.json();

      // taskOrderでソート
      const sorted = data.sort(
        (a: Task, b: Task) => (a.taskOrder ?? 0) - (b.taskOrder ?? 0)
      );

      setTasks(sorted);
      setError(null);
    } catch (e: any) {
      setError(e.message);
      setTasks([]);
    }
  };

  const handleRegister = async () => {
    setLoading(true);
    setResultMessage("");

    const userId = getUserId();
    const licenseId = getLicenseId();

    if (!userId || !licenseId) {
      setResultMessage("⚠️ userIdまたはlicenseIdが取得できません。");
      setLoading(false);
      return;
    }

    try {
      const insertPResponse = await fetch(
        `${BASE_URL}/insert_P?lisenceId=${licenseId}&userId=${userId}`
      );
      if (!insertPResponse.ok) {
        setResultMessage("⚠️ insert_P 呼び出しに失敗しました");
        setLoading(false);
        return;
      }


      const response = await fetch(`${BASE_URL}/studying`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, licenseId }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setResultMessage(`⚠️ 登録失敗: ${result.message || "不明なエラー"}`);
        setLoading(false);
        return;
      }

      const insertPResult = await insertPResponse.json();
      console.log("insert_P 結果:", insertPResult);

      setResultMessage(`✅ 登録成功: ID = ${result.data.studyingId}`);
      navigate('/task');

      await fetchTasks(licenseId);
    } catch (error) {
      console.error("通信エラー:", error);
      setResultMessage("⚠️ 通信エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const licenseId = getLicenseId();
    if (licenseId) {
      fetchTasks(licenseId);
    }
  }, []);

  return (
    <div className="h-screen flex flex-col max-w-3xl mx-auto p-6 font-sans">
      {/* タスク一覧（スクロール可能） */}
      <div className="flex-1 overflow-y-auto bg-white shadow-md rounded-xl p-6 mb-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">📋 タスク一覧</h2>

        {error && <p className="text-red-600 mb-4">⚠️ {error}</p>}
        {tasks.length === 0 && !error && (
          <p className="text-gray-500">登録可能なタスクがありません。</p>
        )}

        <ul className="space-y-4">
          {tasks.map((task, index) => (
            <li
              key={index}
              className="bg-blue-50 border border-blue-200 rounded-lg p-4 shadow-sm"
            >
              <p className="text-lg font-semibold text-blue-900">
                📝 タスク名: {task.taskName}
              </p>
              <p className="text-gray-700 mt-1">📄 内容: {task.contents}</p>
              <p className="text-sm mt-2 text-gray-500">
                テンプレート: {task.template ? "はい" : "いいえ"}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* 登録ボタンと結果メッセージ（フッターに埋もれないよう余白確保） */}
      <div className="text-center pb-[120px]">
        <div className="flex justify-center gap-4 flex-wrap mb-4">
          <button
            onClick={() => window.history.back()}
            className="px-6 py-2 text-white text-lg font-semibold bg-blue-600 hover:bg-blue-700 rounded-lg shadow disabled:opacity-50 transition-all"
          >
            キャンセル
          </button>
          <button
            onClick={handleRegister}
            disabled={loading}
            className="px-6 py-2 text-white text-lg font-semibold bg-blue-600 hover:bg-blue-700 rounded-lg shadow disabled:opacity-50 transition-all"
          >
            {loading ? "登録中..." : "📥 タスクを登録する"}
          </button>
        </div>

        {resultMessage && (
          <p className="mt-4 text-sm text-gray-800">{resultMessage}</p>
        )}
      </div>
    </div>
  );
}
