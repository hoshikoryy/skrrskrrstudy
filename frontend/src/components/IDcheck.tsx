import { useEffect, useState } from 'react';
import { getUserId } from '../hooks/userId';
import { getLicenseId } from '../hooks/LicenseId';

export default function Profile() {
  const [userId, setUserId] = useState<string | null>(null);
  const [licenseId, setLicenseId] = useState<string | null>(null);

  useEffect(() => {
    setUserId(getUserId());
    setLicenseId(getLicenseId());
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">プロフィールページ</h2>
      <div className="space-y-2">
        {userId ? (
          <p>あなたのユーザーIDは: <span className="font-mono">{userId}</span></p>
        ) : (
          <p>ユーザーIDが見つかりません（未ログイン？）</p>
        )}
        {licenseId ? (
          <p>選択中の資格ID: <span className="font-mono">{licenseId}</span></p>
        ) : (
          <p>資格IDが設定されていません</p>
        )}
      </div>
    </div>
  );
}
