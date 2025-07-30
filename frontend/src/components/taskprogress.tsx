
import { useEffect, useState} from "react";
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

function SimpleBarChart({
  completedCount,
  totalCount,
}: {
  completedCount: number;
  totalCount: number;
}) {
  const percent = totalCount > 0 ? completedCount / totalCount : 0;
  const completedPercent = percent * 100;



function ExampleImage({ percent }: { percent: number }) {
  const [imageSrc, setImageSrc] = useState<string>("");

  useEffect(() => {
    if (percent >= 1) {
      fetch(`${BASE_URL}/randImage`)
        .then((res) => res.json())
        .then((data) => {
          // imageIdを使って画像のURLを生成
          setImageSrc(`https://d1hg7ge8vuqxbl.cloudfront.net/${data.fileName}`);
        })
        .catch(() => {
          setImageSrc("/aws.png"); // エラー時の代替画像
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

  return <img src={imageSrc} alt="進捗イメージ" style={{ maxWidth: 120 }} />;
}


  return (
    <div style={{ width: 400, margin: "0 auto", textAlign: "center" }}>
      {/* 画像表示部分を ExampleImage コンポーネントに置き換え */}
      <div style={{ marginBottom: 20 }}>
        <ExampleImage percent={percent} />
      </div>


      {/* 進捗バーのSVG描画 */}
      <svg width={svgWidth} height={svgHeight}>
        {/* 背景バー（未完了部分） */}
        <rect
          x={barX}
          y={barY}
          width={barWidth}
          height={barHeight}
          rx={barHeight / 2}  // 横方向の角丸：高さの半分
          ry={barHeight / 2}  // 縦方向の角丸も追加
          // rx={10}          // 角丸
          fill="#e5e7eb"    // 薄いグレー
        />
        {/* 完了バー */}
        <rect
          x={barX}
          y={barY}
          width={completedWidth}
          height={barHeight}
          rx={10}
          fill="#34d399"    // 緑色
        />
        {/* パーセントテキスト */}
        <text
          x={svgWidth / 2}
          y={barY + barHeight - 33} // バーの下に表示
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize={size * 0.18}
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
  const [userTasks, setUserTasks] = useState<UserTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [licenseFilter, setLicenseFilter] = useState("All");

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
      .then((data) => setUserTasks(data))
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
  const filteredTasks = licenseFilter === "All" ? userTasks : licenseGroups[licenseFilter] || [];
  const completedCount = filteredTasks.filter((t) => t.completed).length;
  const totalCount = filteredTasks.length;
  const licenseOptions = ["All", ...Object.keys(licenseGroups).sort()];

  return (
    <div
      className="max-w-full mx-auto p-4 font-sans flex flex-col"
      style={{ height: "100vh" }}
    >
      {/* ヘッダー */}
      <h2 className="font-bold text-center mb-4 text-gray-800 text-xl sm:text-lg md:text-2xl"
  style={{ flex: "0 0 24px" }}
>
  📈 進捗
</h2>


      {/* 進捗バー */}
      <div
        className="bg-white shadow-md rounded-xl p-4 mb-4 mx-auto w-full max-w-md flex-shrink-0"
        style={{ height: 160, maxWidth: "100%" }}
      >
        <SimpleBarChart completedCount={completedCount} totalCount={totalCount} />
      </div>

      {/* タスクリスト（フッター考慮し高さをcalcで調整） */}
      <div
        className="bg-white shadow-md rounded-xl p-4 w-full flex flex-col"
        style={{
          maxHeight: "calc(100vh - 240px)", // ヘッダーと進捗バー分の高さを引く
          minHeight: 0,
        }}
      >
        {/* タイトルとフィルターはスクロールさせない */}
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

        {/* ここがスクロール可能な領域 */}
        <div
          style={{
            overflowY: "auto",
            flexGrow: 1,
            minHeight: 0,
          }}
        >
          <ul className="space-y-3 pr-2 pb-20">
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
