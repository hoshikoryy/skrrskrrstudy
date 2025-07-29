import '../App.css'; // フォント用CSSをインポート（後述）
import { useNavigate } from "react-router-dom";

export default function StartScreen() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/login"); // 遷移先パスに変更してください
  };

  return (
    <div
      className="h-screen w-screen flex flex-col justify-start items-center bg-white text-center pt-80 px-4 cursor-pointer"
      onClick={handleClick}
    >
      <h1
        className="mb-4 text-blue-600 leading-tight"
        style={{
          fontFamily: "Titan One, cursive",
          fontSize: "clamp(3rem, 8vw, 7rem)",
        }}
      >
        Skrr Skrr<br />
        Study
      </h1>
      <p
        className="text-blue-400"
        style={{ fontSize: "clamp(1.2rem, 4vw, 2.5rem)" }}
      >
        Touch the screen
      </p>
    </div>
  );
}





