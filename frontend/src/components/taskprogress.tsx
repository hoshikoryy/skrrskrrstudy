import { useEffect, useState } from "react";

import type { Progress } from "../types/progress"; // 進捗情報の型定義
import type { Task } from "../types/task"; // タスク情報の型定義
import { BASE_URL } from "../types/url"; // APIのベースURL
import { getUserId } from "../hooks/userId"; // ユーザーID取得フック


// プロパティの型定義
interface SimpleBarChartProps {
  completedCount: number; // 完了タスク数
  totalCount: number;     // タスク総数
  size?: number;          // サイズ（高さ） デフォルト160
}

// 進捗バーを描画するコンポーネント
function SimpleBarChart({ completedCount, totalCount, size = 160 }: SimpleBarChartProps) {
  // 完了率を計算
  const percent = totalCount > 0 ? completedCount / totalCount : 0;

  // SVGの幅と高さの設定
  const svgWidth = 400;
  const svgHeight = size;

  // バーの高さ
  const barHeight = 20;

  // バーの幅はsizeに比例させて計算
  const barWidth = size * 1.5;

  // バーのX座標（中央寄せ）
  const barX = (svgWidth - barWidth) / 2;

  // バーのY座標（縦中央）
  const barY = svgHeight / 2 - barHeight / 2;

  // 完了部分の幅
  const completedWidth = barWidth * percent;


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

// メインの進捗管理コンポーネント
export default function ProgressManager() {
  // ユーザーID状態
  const [userId, setUserId] = useState<string | null>(null);

  // 進捗リスト（配列）
  const [progressList, setProgressList] = useState<Progress[]>([]);

  // タスクリスト（配列）
  const [tasks, setTasks] = useState<Task[]>([]);

  // ローディング状態
  const [loading, setLoading] = useState(true);

  // エラー状態（あればメッセージ）
  const [error, setError] = useState<string | null>(null);

  // 初回マウント時にユーザーID取得＆APIからデータ取得
  useEffect(() => {
    const uid = getUserId();

    if (!uid) {
      setError("ユーザーIDが見つかりません");
      setLoading(false);
      return;
    }
    setUserId(uid);

    
    // progressとtasksを同時に取得
    Promise.all([
      fetch(`${BASE_URL}/progress`)
        .then((res) => {
          if (!res.ok) throw new Error("通信エラー(progress)");
          return res.json();
        }),
      fetch(`${BASE_URL}/tasks`)
        .then((res) => {
          if (!res.ok) throw new Error("通信エラー(tasks)");
          return res.json();
        }),
    ])
      .then(([progressData, tasksData]) => {
        // ユーザーIDに合致する進捗のみセット
        setProgressList(progressData.filter((p: Progress) => p.userId === uid));
        setTasks(tasksData);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  // タスクの完了状態を切り替える関数
  const toggleCompleted = async (progressId: string, currentCompleted: boolean) => {
    try {
      const res = await fetch(`${BASE_URL}/progress/update`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ progressId, completed: !currentCompleted }),
      });
      if (!res.ok) throw new Error("更新に失敗しました");

      // 更新後、最新の進捗データを再取得
      if (userId) {
        const resProgress = await fetch(`${BASE_URL}/progress`);
        const data: Progress[] = await resProgress.json();
        setProgressList(data.filter((p) => p.userId === userId));
      }
    } catch (e: any) {
      alert(`エラー: ${e.message}`);
    }
  };

  // ローディング時の表示
  if (loading)
    return <div className="text-center mt-10">読み込み中...</div>;

  // エラー表示
  if (error)
    return <div className="text-center mt-10 text-red-500">エラー: {error}</div>;

  // 完了したタスク数をカウント
  const completedCount = progressList.filter((p) => p.completed).length;

  // タスク総数
  const totalCount = progressList.length;

  return (
    <div
      className="max-w-2xl mx-auto p-4 font-sans"
      style={{ height: "calc(100vh - 120px)" }}
    >
      {/* タイトル */}
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        📈 進捗
      </h2>

      {/* 進捗バー表示 */}
      <div
        className="bg-white shadow-md rounded-xl p-6 mb-6 flex justify-center"
        style={{ flexShrink: 0, height: 250 }}
      >
        <SimpleBarChart completedCount={completedCount} totalCount={totalCount} />
      </div>


{/* タスク一覧 */}
<div
  className="bg-white shadow-md rounded-xl p-4"
  style={{ height: "380px", overflowY: "auto" }}
>
  <h3
    className="text-lg font-semibold mb-0 text-gray-800 bg-white"
    style={{ paddingTop: '1rem', paddingBottom: '1rem' }}
  >
    ✅ タスクリスト
  </h3>


  <ul className="space-y-3 pr-2 pb-20">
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
          <span className="text-sm font-medium">
            {task ? task.taskName : p.progressId}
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


