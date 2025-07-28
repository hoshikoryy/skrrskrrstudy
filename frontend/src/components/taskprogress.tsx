import { useEffect, useState } from "react";
import type { Progress } from "../types/progress";
import type { Task } from "../types/task";
import { BASE_URL } from "../types/url";
import { getUserId } from "../hooks/userId";
// import A from './pic/aws.png'; // CommunitySelect.tsx から見た相対パス



interface SimplePieChartProps {
  completedCount: number;
  totalCount: number;
  size?: number; // 円グラフのサイズ(px)
}

function SimplePieChart({ completedCount, totalCount, size = 160 }: SimplePieChartProps) {
  const radius = size / 2 - 10; // 半径（余白10px分引く）
  const circumference = 2 * Math.PI * radius;
  const percent = totalCount > 0 ? completedCount / totalCount : 0;
  const completedLength = circumference * percent;

  return (
    <div style={{ width: size * 3.6, height: size + 140, textAlign: 'center' }}>
      <img src ="public/aws.png"/>
        {/* src={A}
        alt="Lambdaロゴ"
        style={{
          width: '130px',          // 大きめの幅を指定
          height: 'auto',          // 高さは自動調整
          display: 'block',        // ブロック要素にして
          margin: '0 auto 0px',   // 上下中央寄せ（下に余白20px）
          objectFit: 'contain',
        }}
      /> */}

      <svg width={size * 3.6} height={size + 140}>
        {/* 背景の未完了グレーバー */}
        <rect
          x={(size * 0.05) * 3.6}
          y={size / 2 - 5} // 下げすぎないように調整
          width={(size * 0.9) * 3.6}
          height={20}
          rx={10}
          fill="#e5e7eb"
        />
        <rect
          x={(size * 0.05) * 3.6}
          y={size / 2 - 5}
          width={((size * 0.9) * 3.6) * (completedCount / totalCount)}
          height={20}
          rx={10}
          fill="#34d399"
        />

        {/* 中央のパーセント表示 */}
        <text
          x="50%"
          y={size * 0.35} // px指定で調整
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize={size * 0.2}
          fill="#111"
          fontWeight="bold"
        >
          {totalCount > 0 ? `${Math.round(percent * 100)}%` : "0%"}
        </text>
      </svg>
    </div>

  );
}

export default function ProgressManager() {
  const [userId, setUserId] = useState<string | null>(null);
  const [progressList, setProgressList] = useState<Progress[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const uid = getUserId();
    setUserId(uid);

    if (uid) {
      fetchProgress(uid);
      fetchTasks();
    } else {
      setError("ユーザーIDが見つかりません");
      setLoading(false);
    }
  }, []);

  const fetchProgress = async (uid: string) => {
    try {
      const res = await fetch(`${BASE_URL}/progress`);
      if (!res.ok) throw new Error("通信エラー(progress)");
      const data: Progress[] = await res.json();

      const filtered = data.filter((p) => p.userId === uid);
      setProgressList(filtered);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${BASE_URL}/tasks`);
      if (!res.ok) throw new Error("通信エラー(tasks)");
      const data = await res.json();
      setTasks(data);
    } catch (e: any) {
      setError(e.message);
    }
  };

  // 以下を参考にしよう　128まで
  const toggleCompleted = async (
    progressId: string,
    currentCompleted: boolean
  ) => {
    try {
      const response = await fetch(`${BASE_URL}/progress/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          progressId,
          completed: !currentCompleted,
        }),
      });

      if (!response.ok) throw new Error("更新に失敗しました");

      if (userId) {
        fetchProgress(userId);
      }
    } catch (e: any) {
      alert("エラー: " + e.message);
    }
  };

  const completedCount = progressList.filter((p) => p.completed).length;
  const totalCount = progressList.length;

  if (loading)
    return <div className="text-center mt-10">読み込み中...</div>;
  if (error)
    return (
      <div className="text-center mt-10 text-red-500">エラー: {error}</div>
    );

  return (
    <div
      className="flex flex-col p-4 max-w-2xl mx-auto font-sans"
      style={{ height: "calc(100vh - 120px)" }} // フッター(60px) + 任意余白60pxを考慮
    >
      {/* タイトル */}
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        📊 進捗ダッシュボード
      </h2>

      {/* グラフ部分（固定高さ） */}
      <div
        className="bg-white shadow-md rounded-xl p-6 mb-6 flex justify-center"
        style={{ flexShrink: 0, height: 250 }}
      >
        <SimplePieChart completedCount={completedCount} totalCount={totalCount} />
      </div>

      {/* タスクリスト部分（スクロール可能） */}
      <div className="flex-1 overflow-y-auto bg-white shadow-md rounded-xl p-4 min-h-0">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
          ✅ タスクリスト
        </h3>
        <ul className="space-y-3 pr-2">
          {progressList.map((p) => {
            const task = tasks.find((t) => t.taskId === p.taskId);
            return (
              <li
                key={p.progressId}
                className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 ${
                  p.completed
                    ? "bg-gray-200 text-gray-500 line-through"
                    : "bg-blue-50 text-gray-800"
                }`}
              >
                <span className="text-sm">
                  <strong>{task ? task.taskName : p.taskId}</strong>
                </span>
                <button
                  className={`px-3 py-1 text-xs rounded-md transition-colors ${
                    p.completed
                      ? "bg-gray-400 hover:bg-gray-500 text-white"
                      : "bg-blue-500 hover:bg-blue-600 text-white"
                  }`}
                  onClick={() => toggleCompleted(p.progressId, p.completed)}
                >
                  {p.completed ? "未完了に戻す" : "完了にする"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

    </div>
  );
}
