import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { saveLicenseId } from '../hooks/LicenseId';
import { BASE_URL } from "../types/url";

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

  useEffect(() => {
    const fetchLicenses = async () => {
      try {
        const response = await fetch(`${BASE_URL}/licenses`);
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
    saveLicenseId(license.licenseId);
    navigate('/about');
  };

  return (
  <div className="min-h-screen flex justify-center bg-white dark:bg-gray-900">
    <div className="shadow-xl rounded-2xl p-8 w-full max-w-xl space-y-6 mt-8">
      <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
        📚 取得したい資格を選んでください
      </h1>

      {loading ? (
        <p className="text-center text-gray-500 dark:text-gray-400">読み込み中...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <div className="overflow-y-auto max-h-[60vh] pr-2 pb-24">
          <ul className="space-y-4">
            {licenses.map((license) => (
              <li
                key={license.licenseId}
                className="flex items-center justify-between bg-blue-50 dark:bg-gray-800 border border-blue-200 dark:border-gray-700 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <p className="text-lg font-semibold text-gray-800 dark:text-white">
                    {license.licenseName}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    カテゴリ: {license.category}
                  </p>
                </div>
                <button
                  onClick={() => handleSelect(license)}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 px-4 rounded-md transition-all"
                >
                  選択
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  </div>
  );

};

export default LicenseChoice;
