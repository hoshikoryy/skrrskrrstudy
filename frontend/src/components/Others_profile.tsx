import React, { useState } from 'react';

const Others_profile = () => {
  const photoOptions = [
    './pic/aws.png',
  ];

  const initialProfile = {
    photoUrl: photoOptions[0],
    name: '山田 太郎',
    department: '営業部',
    message: '「いつも笑顔で全力投球！」',
    expertise: 'ネットワーク設計',
    certification: 'AWS認定ソリューションアーキテクト',
  };

  const [profile, setProfile] = useState(initialProfile);
  const [tempProfile, setTempProfile] = useState(initialProfile);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (field: keyof typeof profile, value: string) => {
    setTempProfile(prev => ({ ...prev, [field]: value }));
  };

  const handlePhotoSelect = (url: string) => {
    setTempProfile(prev => ({ ...prev, photoUrl: url }));
  };

  const handleSave = () => {
    setProfile(tempProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  return (
    <div className="max-w-sm mx-auto p-6 bg-white shadow-md rounded-lg relative text-center">
      {/* 編集ボタン（右上） */}
      {!isEditing && (
        <button
          onClick={() => setIsEditing(true)}
          className="absolute top-4 right-4 text-blue-600 hover:underline text-sm"
        >
          ✏️ 編集
        </button>
      )}

      {/* キャンセルボタン（左上・編集モード時） */}
      {isEditing && (
        <button
          onClick={handleCancel}
          className="absolute top-4 left-4 text-blue-600 hover:underline text-sm"
        >
          ← 戻る
        </button>
      )}

      {/* プロフィール写真 */}
      <div className="flex justify-center mb-4">
        <img
          src={isEditing ? tempProfile.photoUrl : profile.photoUrl}
          alt="プロフィール写真"
          className="w-32 h-32 rounded-full object-cover border-4 border-blue-400"
        />
      </div>

      {/* 写真選択（編集モード時のみ表示） */}
      {isEditing && (
        <div className="flex justify-center space-x-3 mb-6">
          {photoOptions.map((url) => (
            <img
              key={url}
              src={url}
              alt="候補写真"
              className={`w-16 h-16 rounded-full object-cover cursor-pointer border-2 ${
                tempProfile.photoUrl === url ? 'border-blue-600' : 'border-transparent'
              }`}
              onClick={() => handlePhotoSelect(url)}
              title="クリックして選択"
            />
          ))}
        </div>
      )}

      {/* 各項目 */}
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
        label="一言"
        value={isEditing ? tempProfile.message : profile.message}
        editable={isEditing}
        onChange={(val) => handleChange('message', val)}
      />

      <ProfileField
        label="専門領域"
        value={isEditing ? tempProfile.expertise : profile.expertise}
        editable={isEditing}
        onChange={(val) => handleChange('expertise', val)}
      />

      <ProfileField
        label="挑戦中"
        value={isEditing ? tempProfile.certification : profile.certification}
        editable={isEditing}
        onChange={(val) => handleChange('certification', val)}
      />

      {/* 保存ボタン（中央下部） */}
      {isEditing && (
        <div className="mt-6 text-center">
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
          >
            ✅ 保存
          </button>
        </div>
      )}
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
  <div className="mb-4 text-left">
    <label className="block text-gray-600 mb-1 font-semibold">{label}</label>
    {editable ? (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      />
    ) : (
      <p className="text-gray-800">{value}</p>
    )}
  </div>
);

export default Others_profile;
