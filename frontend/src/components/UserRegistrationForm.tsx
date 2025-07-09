// src/components/UserRegistrationForm.tsx
// import React, { useState, FormEvent } from 'react';
import { useState} from 'react';
import type { FormEvent } from 'react';

const UserRegistrationForm = () => {
  // useStateに型引数を指定して、emailとpasswordがstring型であることを明示
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  // イベントオブジェクトの型をFormEvent<HTMLFormElement>として明示
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // ここにユーザー登録のロジックを記述
    // 例: APIへのデータ送信
    console.log('登録データ:', { email, password });
    alert('登録が完了しました！（実際にはサーバーに送信されます）');
    // フォームをリセット
    setEmail('');
    setPassword('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          メールアドレス
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          パスワード
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>
      <div>
        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          登録
        </button>
      </div>
    </form>
  );
};

export default UserRegistrationForm;