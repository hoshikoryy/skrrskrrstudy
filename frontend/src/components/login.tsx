import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // APIエンドポイント
  const API_BASE = 'http://localhost:5173/login';

  // APIからアイテムを取得する関数
  const fetchItems = async () => {
    try {
      const res = await fetch(API_BASE);
      if (!res.ok) throw new Error('データ取得に失敗しました');
      const data = await res.json();
      return data;
    } catch (err) {
      console.error('Fetch error:', err);
      return [];
    }
  };

  // フォームの送信イベントハンドラ
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`メール: ${email}\nパスワード: ${password}`);

    // フォーム送信後にAPIからデータを取得
    const items = await fetchItems();
    console.log('取得したアイテム:', items);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800 ">
      <div className="bg-white dark:bg-gray-900 p-8 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
          ログイン
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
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
            <label className="block text-gray-700 dark:text-gray-300">パスワード</label>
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
            className="w-full bg-blue-500 hover:bg-blue-700 text-white py-2 rounded"
          >
            ログイン
          </button>
        </form>
      </div>
    </div>
  );
}

