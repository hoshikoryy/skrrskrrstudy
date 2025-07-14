import React, { useState } from "react";

const License_choice: React.FC = () => {
  const [qualification, setQualification] = useState("");
  const [list, setList] = useState<string[]>([]);

  const handleAdd = () => {
    if (!qualification.trim()) return;
    setList([...list, qualification.trim()]);
    setQualification("");
  };

  const handleDelete = () => {
    setList(list.slice(0, -1));
  };

  return (
    <div style={{ padding: 20, maxWidth: 400, margin: "auto" }}>
      <h1>あなたが取りたい資格は？</h1>

      <input
        type="text"
        placeholder="資格名を入力"
        value={qualification}
        onChange={(e) => setQualification(e.target.value)}
        style={{ width: "70%", padding: 8, fontSize: 16 }}
      />
      <button onClick={handleAdd} style={{ marginLeft: 8, padding: "8px 16px" }}>
        登録
      </button>
      <button onClick={handleDelete} style={{ marginLeft: 8, padding: "8px 16px" }}>
        削除
      </button>

      <ul style={{ marginTop: 20 }}>
        {list.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
};


export default License_choice;

