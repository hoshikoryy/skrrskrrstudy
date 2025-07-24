import { useState } from 'react';

const My_profile = () => {
  const initialProfile = {
    name: '',
    department: '',
    expertise: '',
    certification: '',
    message: '',
  };

  const [profile, setProfile] = useState(initialProfile);
  const [tempProfile, setTempProfile] = useState(initialProfile); // 編集用の一時状態
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (field: keyof typeof profile, value: string) => {
    setTempProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setProfile(tempProfile); // 編集内容を確定
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempProfile(profile); // 一時状態を元に戻す
    setIsEditing(false);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white shadow-xl rounded-2xl border border-gray-200 relative">
      {/* 編集ボタン（右上） */}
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

      {/* 戻るボタン（左上、編集モード時のみ） */}
      {isEditing && (
        <div className="absolute top-4 left-4">
          <button
            onClick={handleCancel}
            className="text-sm text-blue-600 hover:underline"
          >
            ← 戻る
          </button>
        </div>
      )}

      <div className="px-6 py-8">
        <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-center">👤 プロフィール</h2>

        <div className="space-y-5 text-sm text-gray-700">
          <ProfileField
            label="名前"
            value={isEditing ? tempProfile.name : profile.name}
            editable={isEditing}
            onChange={(val) => handleChange('name', val)}
          />
          <ProfileField
            label="部署"
            value={isEditing ? tempProfile.department : profile.department}
            editable={isEditing}
            onChange={(val) => handleChange('department', val)}
          />
          <ProfileField
            label="専門領域"
            value={isEditing ? tempProfile.expertise : profile.expertise}
            editable={isEditing}
            onChange={(val) => handleChange('expertise', val)}
          />
          <ProfileField
            label="挑戦中の資格"
            value={isEditing ? tempProfile.certification : profile.certification}
            editable={isEditing}
            onChange={(val) => handleChange('certification', val)}
          />
          <ProfileField
            label="一言"
            value={isEditing ? tempProfile.message : profile.message}
            editable={isEditing}
            onChange={(val) => handleChange('message', val)}
          />
        </div>

        {/* 保存ボタン（中央下部） */}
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