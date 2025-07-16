import { useEffect, useState } from 'react';
import { getUserId } from '../hooks/userId';

export default function Profile() {
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const id = getUserId();
    setUserId(id);
  }, []);

  return (
    <div className="p-4">
      <h2>プロフィールページ</h2>
      {userId ? (
        <p>あなたのユーザーIDは: {userId}</p>
      ) : (
        <p>ユーザーIDが見つかりません（未ログイン？）</p>
      )}
    </div>
  );
}