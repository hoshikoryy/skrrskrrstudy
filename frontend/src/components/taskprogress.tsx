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

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-md mt-10">
      <h2 className="text-xl font-bold text-center mb-4">タスク進捗</h2>

      {/* プログレス円 */}
      <div className="relative w-32 h-32 mx-auto mb-6">
        <svg className="w-full h-full">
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
            className="text-blue-500"
            strokeWidth="10"
            strokeDasharray="314"
            strokeDashoffset={314 - (314 * progress) / 100}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="50"
            cx="64"
            cy="64"
          />
        </svg>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-lg font-semibold">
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
            className={`cursor-pointer px-4 py-2 rounded-md border ${
              task.completed
                ? 'bg-green-100 text-green-700 line-through'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
