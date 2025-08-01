import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUserId } from '../hooks/userId';
import { BASE_URL } from "../types/url";

export default function Login() {
  const [username, setUsername] = useState('');
  const [domain, setDomain] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const domains = ['gmail.com', 'yahoo.co.jp', 'hotmail.com', 'outlook.com','example.com'];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setIsSuccess(false);

    const email = `${username}@${domain}`;

    try {
      const res = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setMessage(`ようこそ、${data.user.email} さん！`);
        setIsSuccess(true);
        saveUserId(data.user.userId);
        setTimeout(() => navigate('/task'), 1000);
      } else {
        setMessage(data.message || 'ログイン失敗');
        setIsSuccess(false);
      }
    } catch (err) {
      console.error('通信エラー:', err);
      setMessage('通信エラーが発生しました');
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black transition-all duration-500">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-2xl w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-8">
          🌟 ログイン
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-300 mb-2">
              メールアドレス
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ユーザー名"
                className="w-1/2 pl-3 pr-2 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-400 outline-none transition duration-200"
                required
              />
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-1/2 py-2 px-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-400 outline-none transition duration-200"
                required
              >
                <option value="" disabled>ドメイン選択</option>
                {domains.map((d) => (
                  <option key={d} value={d}>@{d}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-600 dark:text-gray-300 mb-2">
              パスワード
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2 text-lg">🔒</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-4 py-2 w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-400 outline-none transition duration-200"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 flex items-center justify-center"
            disabled={isLoading}
          >
            {isLoading ? '⏳ ログイン中...' : 'ログイン'}
          </button>
        </form>

        {message && (
          <div
            className={`mt-6 px-4 py-3 rounded-xl text-sm text-center transition duration-300 ${
              isSuccess
                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200'
                : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200'
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
