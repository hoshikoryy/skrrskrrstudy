import { useEffect, useState } from "react";
import { BASE_URL } from "../types/url";
import { getUserId } from "../hooks/userId";

interface UserTask {
  progressId: string;
  userId: string;
  taskId: string;
  taskName: string;
  contents: string;
  licenseName: string;
  completed: boolean;
}

function ExampleImage({ percent }: { percent: number }) {
  const [imageSrc, setImageSrc] = useState<string>("");

  useEffect(() => {
    if (percent >= 1) {
      fetch(`${BASE_URL}/randImage`)
        .then((res) => res.json())
        .then((data) => {
          setImageSrc(`https://d1hg7ge8vuqxbl.cloudfront.net/${data.fileName}`);
        })
        .catch(() => {
          setImageSrc("/aws.png");
        });
    } else if (percent >= 0.61) {
      setImageSrc(`https://d1hg7ge8vuqxbl.cloudfront.net/egg61.png`);
    } else if (percent >= 0.31) {
      setImageSrc(`https://d1hg7ge8vuqxbl.cloudfront.net/egg31.png`);
    } else {
      setImageSrc(`https://d1hg7ge8vuqxbl.cloudfront.net/egg0.png`);
    }
  }, [percent]);

  if (!imageSrc) return <p>画像読み込み中...</p>;
  return <img src={imageSrc} alt="進捗イメージ" className="mx-auto mb-2 max-w-[120px] h-auto" />;
}

function SimpleBarChart({
  completedCount,
  totalCount,
}: {
  completedCount: number;
  totalCount: number;
}) {
  const percent = totalCount > 0 ? completedCount / totalCount : 0;
  const completedPercent = percent * 100;

  return (
    <div className="text-center w-full">
      <ExampleImage percent={percent} />
      <div className="relative w-full bg-gray-200 rounded-full h-5 overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-green-400 transition-all duration-500"
          style={{ width: `${completedPercent}%` }}
        />
        <span className="absolute inset-0 flex justify-center items-center font-bold text-sm text-gray-900">
          {`${Math.round(percent * 100)}%`}
        </span>
      </div>
    </div>
  );
}

export default function ProgressManager() {
  const [userId, setUserId] = useState<string | null>(null);
  const [userTasks, setUserTasks] = useState<UserTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [licenseFilter, setLicenseFilter] = useState("");

  useEffect(() => {
    const uid = getUserId();
    if (!uid) {
      setError("ユーザーIDが見つかりません");
      setLoading(false);
      return;
    }
    setUserId(uid);

    fetch(`${BASE_URL}/usertasks?userId=${uid}`)
      .then((res) => {
        if (!res.ok) throw new Error("タスク取得に失敗しました");
        return res.json();
      })
      .then((data) => {
        setUserTasks(data);
        const licenses: string[] = [...new Set((data as UserTask[]).map((t: UserTask) => t.licenseName))];
        if (licenses.length > 0) setLicenseFilter(licenses[0]);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const toggleCompleted = async (progressId: string, currentCompleted: boolean) => {
    try {
      await fetch(`${BASE_URL}/progress/update`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progressId, completed: !currentCompleted }),
      });

      if (userId) {
        const res = await fetch(`${BASE_URL}/usertasks?userId=${userId}`);
        const data = await res.json();
        setUserTasks(data);
      }
    } catch (e: any) {
      alert(`更新エラー: ${e.message}`);
    }
  };

  if (loading) return <div className="text-center mt-10">読み込み中...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">エラー: {error}</div>;

  const licenseGroups = userTasks.reduce<Record<string, UserTask[]>>((acc, task) => {
    (acc[task.licenseName] = acc[task.licenseName] || []).push(task);
    return acc;
  }, {});
  const filteredTasks = licenseGroups[licenseFilter] || [];
  const completedCount = filteredTasks.filter((t) => t.completed).length;
  const totalCount = filteredTasks.length;
  const licenseOptions = Object.keys(licenseGroups).sort();

  return (
    <div className="flex flex-col h-screen max-h-screen p-4 font-sans">
      {/* ヘッダー */}
      <h2 className="text-center font-bold mb-4 text-gray-800 text-xl sm:text-lg md:text-2xl">
        📈 進捗
      </h2>

      {/* 進捗バー */}
      <div className="bg-white shadow-md rounded-xl p-4 mb-4 max-w-md w-full mx-auto flex-shrink-0">
        <SimpleBarChart completedCount={completedCount} totalCount={totalCount} />
      </div>

      {/* タスクリスト */}
      <div className="bg-white shadow-md rounded-xl p-4 w-full flex flex-col overflow-hidden flex-grow">
        {/* タイトル + フィルター */}
        <div className="flex justify-between items-center mb-4 flex-wrap gap-2 flex-shrink-0">
          <h3 className="text-lg font-semibold text-gray-800">✅ タスクリスト</h3>
          <select
            value={licenseFilter}
            onChange={(e) => setLicenseFilter(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
            style={{ minWidth: 100 }}
          >
            {licenseOptions.map((lic) => (
              <option key={lic} value={lic}>
                {lic}
              </option>
            ))}
          </select>
        </div>

        {/* スクロール領域 */}
        <div className="overflow-y-auto flex-grow min-h-0 pr-2 pb-20">
          <ul className="space-y-3">
            {filteredTasks.map((t) => (
              <li
                key={t.progressId}
                className={`p-3 rounded-lg shadow-sm ${
                  t.completed ? "bg-gray-200 text-gray-500 line-through" : "bg-blue-50 text-gray-800"
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <div>
                    <p className="text-xs text-gray-500">{t.licenseName}</p>
                    <p className="text-sm font-semibold">{t.taskName}</p>
                  </div>
                  <button
                    className={`px-3 py-1 text-sm rounded-md ${
                      t.completed
                        ? "bg-gray-400 hover:bg-gray-500 text-white"
                        : "bg-blue-500 hover:bg-blue-600 text-white"
                    }`}
                    onClick={() => toggleCompleted(t.progressId, t.completed)}
                  >
                    {t.completed ? "未完了" : "完了"}
                  </button>
                </div>
                <p className="text-xs" style={{ whiteSpace: "pre-wrap" }}>
                  {t.contents}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
