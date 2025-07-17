import React, { useEffect, useState } from "react";
import type { Progress } from "../types/progress";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Label,
} from "recharts";

interface Task {
  taskId: string;
  taskName: string;
  contents: string;
  licenseId: string;
  template: boolean;
}

export default function ProgressManager() {
  const [progressList, setProgressList] = useState<Progress[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProgress();
    fetchTasks();
  }, []);

  const fetchProgress = async () => {
    try {
      const res = await fetch("http://localhost:3000/progress");
      if (!res.ok) throw new Error("通信エラー(progress)");
      const data = await res.json();
      setProgressList(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchTasks = async () => {
    try {
      const res = await fetch("http://localhost:3000/tasks");
      if (!res.ok) throw new Error("通信エラー(tasks)");
      const data = await res.json();
      setTasks(data);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const toggleCompleted = async (progressId: string, currentCompleted: boolean) => {
    try {
      const response = await fetch("http://localhost:3000/progress/update", {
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

      fetchProgress(); // 再取得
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

  const COLORS = ["#34d399", "#e5e7eb"];

  if (loading) return <div>読み込み中...</div>;
  if (error) return <div>エラー: {error}</div>;

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">進捗管理</h2>

      <div className="flex justify-center mb-6">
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

      <ul className="space-y-2">
        {progressList.map((p) => {
          const task = tasks.find((t) => t.taskId === p.taskId);
          return (
            <li
              key={p.progressId}
              className="flex items-center justify-between bg-gray-100 p-3 rounded-md"
            >
              <span>
                タスク:{" "}
                <strong>{task ? task.taskName : p.taskId}</strong> -{" "}
                {p.completed ? "✅ 完了" : "⏳ 未完了"}
              </span>
              <button
                className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                onClick={() => toggleCompleted(p.progressId, p.completed)}
              >
                {p.completed ? "未完了に戻す" : "完了にする"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
