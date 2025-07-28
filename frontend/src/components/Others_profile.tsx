import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getUserId } from '../hooks/userId'; // ← ログイン中のID取得
import { BASE_URL } from "../types/url";

type Profile = {
  userName: string;
  department: string;
  expert: string;
  licenseName: string;
  content: string;
  imageURL: string;
};

const Others_profile = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const userIdFromURL = searchParams.get("userId");
  const myUserId = getUserId(); // ← ログインユーザーのID

  useEffect(() => {
    // 自分自身のIDだったら /myProfile にリダイレクト
    if (userIdFromURL && userIdFromURL === myUserId) {
      navigate('/My_profile');
      return;
    }

    if (!userIdFromURL) return;

    fetch(`${BASE_URL}/getUserData?userId=${userIdFromURL}`)
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => {
        console.error('プロフィールの取得に失敗しました', err);
      });
  }, [userIdFromURL, myUserId, navigate]);

  if (!profile) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 text-lg">読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 px-6 py-8 bg-white shadow-xl rounded-2xl text-center flex flex-col items-center relative">
      {/* 戻るボタン */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 text-sm text-blue-600 border border-blue-600 px-3 py-1 rounded hover:bg-blue-50"
      >
        ← 戻る
      </button>

      {/* プロフィール画像 */}
      <img
        src={profile.imageURL}
        alt={`${profile.userName}のプロフィール画像`}
        className="w-32 h-32 rounded-full object-cover border-4 border-blue-400 shadow mb-4"
      />

      {/* 名前 */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{profile.userName}</h2>

      {/* 一言 */}
      <p className="text-gray-600 mb-6 text-base px-2">{profile.content}</p>

      {/* 専門・ライセンス */}
      <div className="w-full flex justify-between text-left text-sm text-gray-700">
        <div>
          <span className="block text-gray-500 text-xs font-semibold">専門領域</span>
          <span>{profile.expert}</span>
        </div>
        <div>
          <span className="block text-gray-500 text-xs font-semibold">挑戦中</span>
          <span>{profile.licenseName}</span>
        </div>
      </div>
    </div>
  );
};

export default Others_profile;
