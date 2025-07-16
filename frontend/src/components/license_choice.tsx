import React, { useState } from "react";

const License_choice: React.FC = () => {
  const [list] = useState<string[]>(["AWS"]);

  const handleSelect = (item: string) => {
    alert(`${item} を選択しました`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800">
      <div className="bg-white dark:bg-gray-900 p-8 rounded shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-black mb-6">
          あなたが取りたい資格は？
        </h1>

        <ul className="space-y-4">
          {list.map((item, index) => (
            <li key={index} className="flex items-center justify-between">
              <span className="text-lg text-gray-800 dark:text-white">{item}</span>
              <div className="space-x-2">
                <button
                  onClick={() => handleSelect(item)}
                  className="bg-blue-500 hover:bg-blue-600 text-white py-1 px-4 rounded"
                >
                  選択
                </button>
                <button
                  disabled
                  className="bg-gray-300 text-gray-600 py-1 px-4 rounded cursor-not-allowed"
                >
                  削除
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default License_choice;
