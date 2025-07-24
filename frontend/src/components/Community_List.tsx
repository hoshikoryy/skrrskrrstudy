import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import awsIcon from './pic/aws.png'; // CommunitySelect.tsx から見た相対パス

export default function CommunitySelect() {
  const [selected, setSelected] = useState<string[]>([]);
  const navigate = useNavigate();

  const list = ['AWS'];

  const toggle = (name: string) => {
    const newSelection = selected.includes(name)
      ? selected.filter(n => n !== name)
      : [name];
    setSelected(newSelection);
    navigate('/task', { state: { selected: newSelection } });
    //  '/task' の部分を変更したらチャット画面に遷移するはず
  };

  return (
    // 画面全体の中央寄せ＋大きな白い枠
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f0f4ff', // 薄い青系背景（好みで変えてください）
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          backgroundColor: '#ffffff', // 白い枠
          borderRadius: 16,
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
          width: 460,
          maxWidth: '100%',
          padding: 24,
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <h3
          style={{
            textAlign: 'center',
            marginBottom: 24,
            color: '#000000',
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          資格コミュニティ一覧
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {list.map((name) => {
            const isSelected = selected.includes(name);
            return (
              <div
                key={name}
                onClick={() => toggle(name)}
                style={{
                  padding: '16px 20px',
                  borderRadius: 0,
                  border: isSelected ? '2px solid #2563eb' : '1px solid #2563eb',
                  backgroundColor: isSelected ? '#bfdbfe' : '#ffffff',
                  boxShadow: isSelected
                    ? '0 4px 12px rgba(37, 99, 235, 0.6)'
                    : 'none',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: 22,
                  color: '#000000',
                  userSelect: 'none',
                  textAlign: 'left',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = '#dbeafe';
                    e.currentTarget.style.color = '#000000';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.color = '#000000';
                  }
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 73,
                    border: '2px solid #2563eb',
                    borderRadius: 6,
                    backgroundColor: '#e0f2fe',
                    flexShrink: 0,
                  }}
                  aria-label="コミュニティ画像スペース"
                >
                  <img
                    src={awsIcon}
                    alt="Lambdaロゴ"
                    style={{ maxWidth: '75px', maxHeight: '72px', objectFit: 'contain',justifyContent: 'center' }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 22,
                      lineHeight: 1,
                      color: '#000000',
                    }}
                  >
                    {name}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontWeight: 500,
                      fontSize: 14,
                      color: '#000000',
                    }}
                  >
                    #初心者可　#質問OK
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
