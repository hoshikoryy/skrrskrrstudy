import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserId } from '../hooks/userId';
import { BASE_URL } from "../types/url";

const My_profile = () => {
  const initialProfile = {
    userName: '',
    department: '',
    expert: '',
    licenseName: '',
    content: '',
    imageURL: '',
  };

  const [profile, setProfile] = useState(initialProfile);
  const [tempProfile, setTempProfile] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const uid = getUserId();
    setUserId(uid);

    if (uid) {
      fetch(`${BASE_URL}/getUserData?userId=${uid}`)
        .then(res => res.json())
        .then(data => {
          setProfile(data);
          setTempProfile(data);
          setLoading(false);
        });
    } else {
      setError("ユーザーIDが見つかりません");
      setLoading(false);
    }
  }, []);

  const handleChange = (field: keyof typeof profile, value: string) => {
    setTempProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setProfile(tempProfile);
    setIsEditing(false);

    try {
      const response = await fetch(`${BASE_URL}/updateProfile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          userName: tempProfile.userName,
          department: tempProfile.department,
          expert: tempProfile.expert,
          licenseName: tempProfile.licenseName,
          content: tempProfile.content,
          imageURL: tempProfile.imageURL,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('保存成功:', data);
    } catch (error) {
      console.error('保存エラー:', error);
    }
  };


  // handleDelete はここにトップレベルで定義
  const handleDelete = async () => {
  
  const confirmed = window.confirm("ユーザーを削除しても良いですか？");

  if (!confirmed) return; // キャンセルされたら何もしない

  try {
    console.log(userId);
    
    const response = await fetch(`${BASE_URL}/userReset?userId=${userId}`, {
      method: "GET",
    });
    if (!response.ok) {
      throw new Error(`削除失敗: ${response.status}`);
    }
    alert("ユーザー情報を削除しました");
    // navigate(""); // 例：トップページへ遷移
  } catch (error) {
    console.error(error);
    alert("削除中にエラーが発生しました");
  }
};

  

  const handleCancel = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  if (loading) return <div>読み込み中...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="h-screen overflow-y-auto bg-gray-50 px-4 py-8 relative">
      <div className="max-w-xl mx-auto bg-white shadow-xl rounded-2xl border border-gray-200 relative pb-[120px]">

        {/* カード内：ページ戻るボタン */}
        {!isEditing && (
          <div className="absolute top-4 left-4">
            <button
            onClick={() => navigate(-1)}
            className="text-sm text-blue-600 hover:underline">
              ← 戻る
            </button>
          </div>
        )}

        {/* 編集キャンセルボタン */}
        {isEditing && (
          <div className="absolute top-4 left-4">
            <button
              onClick={handleCancel}
              className="text-sm text-blue-600 hover:underline"
            >
              ← キャンセル
            </button>
          </div>
        )}

        {/* 編集ボタン */}
        <div className="absolute top-4 right-4">
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="text-sm text-blue-600 hover:underline"
            >
              ✏️ 編集
            </button>
          )}
        </div>

        

        <div className="px-6 py-8">
          <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-center">👤 プロフィール</h2>

          {!isEditing && profile.imageURL && (
            <div className="flex justify-center mb-6">
              <img
                src={profile.imageURL}
                alt="プロフィール画像"
                className="w-35 h-35 rounded-full object-cover border-4 border-blue-400"
              />
            </div>
          )}

          <div className="space-y-5 text-sm text-gray-700">
            <ProfileField
              label="名前"
              value={isEditing ? tempProfile.userName : profile.userName}
              editable={isEditing}
              onChange={(val) => handleChange('userName', val)}
            />
            <ProfileField
              label="部署"
              value={isEditing ? tempProfile.department : profile.department}
              editable={isEditing}
              onChange={(val) => handleChange('department', val)}
            />
            <ProfileField
              label="専門領域"
              value={isEditing ? tempProfile.expert : profile.expert}
              editable={isEditing}
              onChange={(val) => handleChange('expert', val)}
            />
            <ProfileField
              label="挑戦中の資格"
              value={isEditing ? tempProfile.licenseName : profile.licenseName}
              editable={false}
              onChange={(val) => handleChange('licenseName', val)}
            />
            <ProfileField
              label="一言"
              value={isEditing ? tempProfile.content : profile.content}
              editable={isEditing}
              onChange={(val) => handleChange('content', val)}
            />
          </div>

          {isEditing && (
            

            <div className="mt-8 text-center">
              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
              >
                ✅ 保存
              </button>
            </div>
          )}

         {/* ✅✅ここに削除ボタン */}
         {!isEditing && (
          <div className="mt-10 text-center">
            <button
              onClick={handleDelete}
              className="text-blue-600 hover:underline"
            >
              🗑️ ユーザー情報を削除する
            </button>
          </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ProfileField = ({
  label,
  value,
  editable,
  onChange,
}: {
  label: string;
  value: string;
  editable: boolean;
  onChange: (value: string) => void;
}) => (
  <div>
    <label className="block text-gray-600 mb-1 font-medium">{label}</label>
    {editable ? (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      />
    ) : (
      <p className="px-1 text-lg text-gray-800">{value}</p>
    )}
  </div>
);


export default My_profile;