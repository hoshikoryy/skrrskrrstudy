
import { useState } from 'react';

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function TaskProgress() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: '資料作成', completed: true },
    { id: 2, title: 'ミーティング参加', completed: false },
    { id: 3, title: 'レビュー対応', completed: false },
    { id: 4, title: 'メール作成', completed: false },
    { id: 5, title: 'コード作成', completed: false },
    { id: 6, title: '営業', completed: false },
    { id: 7, title: '挨拶', completed: false },
    { id: 8, title: '荷物整理', completed: false },
    { id: 9, title: '環境構築', completed: false },
    { id: 10, title: '掃除', completed: false },
    { id: 11, title: '昼休憩', completed: false },
  ]);

  const completedCount = tasks.filter(task => task.completed).length;
  const totalCount = tasks.length;
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const toggleTask = (id: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 進捗に応じて色を返す関数（Tailwindクラス用）
const getProgressColor = (progress: number) => {
  if (progress === 100) return 'text-blue-800';     // 濃い青
  if (progress >= 90) return 'text-sky-500';        // 水色
  if (progress >= 80) return 'text-purple-500';     // 紫
  if (progress >= 70) return 'text-green-500';      // 緑
  if (progress >= 60) return 'text-lime-500';       // 黄緑
  if (progress >= 50) return 'text-yellow-500';     // 黄色
  if (progress >= 40) return 'text-orange-500';     // オレンジ
  if (progress >= 30) return 'text-pink-500';       // ピンク
  if (progress >= 15) return 'text-red-400';        // 明るい赤
  return 'text-black';                            // 黒
};

const getStrokeColor = (progress: number) => {
  if (progress === 100) return '#1e3a8a';   // 濃い青
  if (progress >= 90) return '#0ea5e9';     // 水色
  if (progress >= 80) return '#8b5cf6';     // 紫
  if (progress >= 70) return '#22c55e';     // 緑
  if (progress >= 60) return '#84cc16';     // 黄緑
  if (progress >= 50) return '#eab308';     // 黄色
  if (progress >= 40) return '#f97316';     // オレンジ
  if (progress >= 30) return '#ec4899';     // ピンク
  if (progress >= 15) return '#f87171';     // 明るい赤
  return 'text-black';                         // 黒
};


  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-md mt-10">
      <h2 className="text-xl font-bold text-center mb-4">タスク進捗</h2>

      {/* プログレス円 */}
      <div className="relative w-32 h-32 mx-auto mb-6">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            className="text-gray-200"
            strokeWidth="10"
            stroke="currentColor"
            fill="transparent"
            r="50"
            cx="64"
            cy="64"
          />
        <circle
          strokeWidth="10"
          strokeDasharray="314"
          strokeDashoffset={314 - (314 * progress) / 100}
          strokeLinecap="round"
          stroke={getStrokeColor(progress)}
          fill="transparent"
          r="50"
          cx="64"
          cy="64"
          style={{ transition: 'stroke-dashoffset 0.7s ease-in-out, stroke 1.5s ease-in-out' }}
        />
        </svg>
        <div
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-lg font-semibold ${getProgressColor(progress)}`}
        >
          {progress}%
        </div>

      </div>

      {/* タスクリスト */}
      <h3 className="text-lg font-semibold mb-2">やるべきタスク</h3>
      <ul className="space-y-2">
        {tasks.map(task => (
          <li
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`cursor-pointer px-4 py-3 rounded-xl shadow-sm border border-gray-300 transition duration-200 ${
              task.completed
                ? 'bg-gradient-to-r from-green-200 to-green-100 text-green-800'
                : 'bg-white hover:bg-blue-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span>{task.title}</span>
              <span className={`text-sm font-semibold ${
                task.completed ? 'text-green-600' : 'text-gray-400'
              }`}>
                {task.completed ? '✔ 完了' : '未完了'}
              </span>
            </div>
          </li>

        ))}
      </ul>
    </div>
  );
}