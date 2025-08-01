import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { saveLicenseId } from "../hooks/LicenseId";
import { getUserId } from "../hooks/userId";
import { BASE_URL } from "../types/url";

type License = {
  licenseId: string;
  category: string;
  licenseName: string;
};

type Studying = {
  studyingId: string;
  passed: boolean;
  licenseId: string;
  userId: string;
};

const LicenseChoice: React.FC = () => {
  const [licenses, setLicenses] = useState<License[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userId = getUserId();
        if (!userId) throw new Error("ユーザーIDが見つかりません");

        // 全登録資格データを取得
        const studyingRes = await fetch(`${BASE_URL}/studying`);
        if (!studyingRes.ok) throw new Error("登録資格の取得に失敗しました");
        const allStudyingData: Studying[] = await studyingRes.json();

        // userIdで絞り込み
        const studyingData = allStudyingData.filter((s) => s.userId === userId);

        // 登録済み資格IDを重複排除して取得
        const registeredLicenseIds = Array.from(
          new Set(studyingData.map((s) => s.licenseId))
        );

        // 全資格一覧を取得
        const licensesRes = await fetch(`${BASE_URL}/licenses`);
        if (!licensesRes.ok) throw new Error("資格一覧の取得に失敗しました");
        const allLicenses: License[] = await licensesRes.json();

        // 登録済み資格を除外してセット
        const registeredSet = new Set(registeredLicenseIds);
        const filtered = allLicenses.filter(
          (license) => !registeredSet.has(license.licenseId)
        );

        setLicenses(filtered);
      } catch (err: any) {
        setError(err.message || "エラーが発生しました");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSelect = (license: License) => {
    saveLicenseId(license.licenseId);
    navigate("/about");
  };

  return (
    <div className="min-h-screen flex justify-center bg-white dark:bg-gray-900">
      <div className="shadow-xl rounded-2xl p-8 w-full max-w-xl space-y-6 mt-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 dark:text-white">
          📚 取得したい資格を
          <br />
          選んでください
        </h1>

        {loading ? (
          <p className="text-center text-gray-500 dark:text-gray-400">読み込み中...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : licenses.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-gray-400">
            選択できる資格がありません
          </p>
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
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-1.5 px-4 rounded-md transition-all whitespace-nowrap min-w-[72px] sm:min-w-[100px] text-center"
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
