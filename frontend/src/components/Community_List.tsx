import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveLicenseId } from '../hooks/LicenseId';
import { BASE_URL } from "../types/url";

type Studying = {
  studyingId: string;
  passed: boolean;
  licenseId: string;
  userId: string;
};

type License = {
  licenseName: string;
  comments: string;
  licenseId: string;
  category: string;
  community: string;
  imageURL: string;
};

export default function UserLicenses() {
  const [userLicenses, setUserLicenses] = useState<License[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        console.error('userId not found in localStorage');
        return;
      }

      try {
        const studyingRes = await fetch(`${BASE_URL}/studying`);
        const studyingData: Studying[] = await studyingRes.json();

        const userLicenseIds = studyingData
          .filter(s => s.userId === userId)
          .map(s => s.licenseId);

        const licenseRes = await fetch(`${BASE_URL}/licenses`);
        const licenseData: License[] = await licenseRes.json();

        const matchedLicenses = licenseData.filter(license =>
          userLicenseIds.includes(license.licenseId)
        );

        setUserLicenses(matchedLicenses);
      } catch (err) {
        console.error('データ取得エラー:', err);
      }
    };

    fetchData();
  }, []);

  const handleClick = (licenseId: string) => {
    saveLicenseId(licenseId);
    navigate('/chat');
  };

  return (
    <div className="relative bg-gray-100 min-h-screen">
      {/* ヘッダー */}
      <header className="p-4 bg-gray-100">
        <h2 className="text-2xl font-bold text-center">コミュニティ一覧</h2>
      </header>

      {/* スクロール可能なリスト（footerを避ける） */}
      <main
        className="overflow-y-auto px-4 pb-6"
        style={{ height: 'calc(100vh - 64px - 120px)' }} // 64px（ヘッダー）＋ 64px（フッター）を除外
      >
        <div className="flex flex-col gap-4 max-w-4xl mx-auto">
          {userLicenses.map(license => (
            <div
              key={license.licenseId}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition-shadow flex items-center p-4"
            >
              <button
                onClick={() => handleClick(license.licenseId)}
                className="flex-shrink-0 focus:outline-none"
                aria-label={`ライセンス ${license.licenseName} の詳細ページへ`}
              >
                <img
                  src={license.imageURL}
                  alt={license.licenseName}
                  className="w-24 h-24 object-cover rounded-md cursor-pointer"
                />
              </button>

              <div className="ml-4 flex flex-col justify-center">
                <h3 className="text-xl font-semibold">{license.licenseName}</h3>
                <p className="text-sm text-gray-600">カテゴリ: {license.category}</p>
                <p className="text-sm text-blue-600 mt-1">{license.comments}</p>
                <p className="text-sm text-gray-800 mt-1">コミュニティ: {license.community}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
