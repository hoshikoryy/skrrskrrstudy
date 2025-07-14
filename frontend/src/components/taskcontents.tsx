const tasks = [
  { id: 1, title: '買い物に行く' },
  { id: 2, title: 'Reactの勉強' },
  { id: 3, title: '運動する' },
];

export default function TaskList() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800">
      <div className="bg-white dark:bg-gray-900 p-8 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6 border-b pb-2">
          タスク一覧
        </h1>
        <ul className="space-y-4">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 rounded px-4 py-3"
            >
              {task.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
