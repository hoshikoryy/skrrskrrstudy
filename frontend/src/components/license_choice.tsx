import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { saveLicenseId } from '../hooks/LicenseId';

type License = {
  licenseId: string;
  category: string;
  licenseName: string;
};

const LicenseChoice: React.FC = () => {
  const [licenses, setLicenses] = useState<License[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // データ取得処理（初回のみ実行）
  useEffect(() => {
    const fetchLicenses = async () => {
      try {
        const response = await fetch("http://localhost:3000/licenses");
        if (!response.ok) throw new Error("サーバーからの取得に失敗しました");
        const data = await response.json();
        setLicenses(data);
      } catch (err: any) {
        setError(err.message || "エラーが発生しました");
      } finally {
        setLoading(false);
      }
    };

    fetchLicenses();
  }, []);

  const handleSelect = (license: License) => {
    alert(`${license.licenseName} ${license.licenseId} を選択しました`);
    saveLicenseId(license.licenseId);
    navigate('/about'); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800">
      <div className="bg-white dark:bg-gray-900 p-8 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-black dark:text-white mb-6">
          あなたが取りたい資格は？
        </h1>

        {loading ? (
          <p className="text-center text-gray-500">読み込み中...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <ul className="space-y-4">
            {licenses.map((license) => (
              <li
                key={license.licenseId}
                className="flex items-center justify-between border-b pb-2"
              >
                <div>
                  <p className="text-lg text-gray-800 dark:text-white">
                    {license.licenseName}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    カテゴリ: {license.category}
                  </p>
                </div>
                <button
                  onClick={() => handleSelect(license)}
                  className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-4 rounded"
                >
                  選択
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default LicenseChoice;
