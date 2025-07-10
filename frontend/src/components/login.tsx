import { useState } from 'react';

// ReactのuseStateフックを使用して、ログインフォームの状態を管理
export default function Login() {
  // メールアドレスとパスワードの状態を管理するためのuseStateフック
  const [email, setEmail] = useState('');
  // パスワードの状態を管理するためのuseStateフック
  const [password, setPassword] = useState('');

  // フォームの送信イベントを処理する関数
  const handleSubmit = (e: React.FormEvent) => {
    // ↑入力値を取得
    // フォームのデフォルトの送信を防ぐ
    e.preventDefault();
    // この下はアラートを表示するようにしているけど実際はAPIにリクエストを送るなどの処理を行う
    alert(`メール: ${email}\nパスワード: ${password}`);
  };

  return (
    // ログインフォームのコンポーネント
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800">{/* 背景色を設定し、中央に配置するためのスタイル */}
      <div className="bg-white dark:bg-gray-900 p-8 rounded shadow-md w-full max-w-md"> {/* フォームのコンテナ */}
        <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6"> {/* タイトルのスタイル */}
          ログイン
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4"> {/* フォームの送信イベントを処理するためのonSubmitハンドラ */}
          <div> {/* メールアドレスの入力フィールド　ここはデータの方によって変わるはず‼︎ */}
            <label className="block text-gray-700 dark:text-gray-300">メールアドレス</label> 
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border rounded bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 dark:text-gray-300">パスワード</label>{/* パスワードの入力フィールド */}
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border rounded bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
          >
            ログイン
          </button>
        </form>
      </div>
    </div>
  );
}
