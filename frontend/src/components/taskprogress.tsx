import { useEffect, useState } from "react";
import type { Progress } from "../types/progress";
import type { Task } from "../types/task";
import { BASE_URL } from "../types/url";
import { getUserId } from "../hooks/userId";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Label,
} from "recharts";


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

      // フロントで userId によるフィルタリング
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
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;


  const chartData = [
     { name: "完了", value: completedCount },
     { name: "未完了", value: totalCount - completedCount },
  ];


  const COLORS = ["#34d399", "#e5e7eb"]; // 緑とグレー


  if (loading) return <div className="text-center mt-10">読み込み中...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">エラー: {error}</div>;

  return (
    <div className="p-4 max-w-2xl mx-auto font-sans">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        📊 進捗ダッシュボード
      </h2>


      <div className="bg-white shadow-md rounded-xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
          タスク進捗率
        </h3>
        <div className="flex justify-center">
          <ResponsiveContainer width="80%" height={200}>
            <PieChart>
              <Pie
                data={chartData}
                innerRadius={60}
                outerRadius={80}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
                <Label
                  value={`${percent}%`}
                  position="center"
                  fill="#111"
                  fontSize={20}
                />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div> 

      <div className="bg-white shadow-md rounded-xl p-6">
  <h3 className="text-lg font-semibold mb-4 text-gray-800">
    ✅ タスクリスト
  </h3>
  <ul className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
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
