import { useState } from "react";

export default function PageWithHeaderFooterInput() {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (message.trim()) {
      console.log("送信:", message);
      setMessage("");
    }
  };

  const handlereload = () => {
    window.location.reload();
  };

  const handleback = () => {
    window.history.back();
  };

  return (
    <div className="h-screen flex flex-col">
      {/* ヘッダー */}
      <header className="fixed top-0 left-0 w-full h-14 bg-white shadow-md flex items-center justify-between px-4 z-50">
        <button
          onClick={handleback}
          className="bg-blue-500 text-white px-3 py-1.5 rounded hover:bg-blue-600"
        >
          戻る
        </button>
        <h1 className="text-lg font-semibold text-center flex-1">
          ヘッダータイトル
        </h1>
        <button
          onClick={handlereload}
          className="bg-green-500 text-white px-3 py-1.5 rounded hover:bg-green-600"
        >
          更新
        </button>
      </header>

      {/* スクロールエリア（チャット本体） */}
      <main className="flex-1 mt-10 px-4 overflow-y-auto pb-55">
        {[...Array(50)].map((_, i) => (
          <p key={i}>チャットログ {i + 1}</p>
        ))}
      </main>

      {/* 入力欄 */}
      <div className="fixed bottom-20 left-0 w-full px-4 z-40">
        <div className="flex bg-white border border-gray-300 rounded-xl px-3 py-2 shadow-md mx-auto max-w-2xl mb-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="メッセージを入力..."
            className="flex-1 outline-none px-2"
          />
          <button
            onClick={handleSend}
            className="ml-2 bg-blue-500 text-white px-4 py-1.5 rounded-lg hover:bg-blue-600"
          >
            送信
          </button>
        </div>
      </div>
    </div>
  );
}
