import { useEffect, useState, useRef } from 'react';
import { getLicenseId } from '../hooks/LicenseId';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from "../types/url";
import { getUserId } from '../hooks/userId';

type ChatLog = {
  time: string;
  talkId: string;
  licenseId: string;
  userId: string;
  content: string;
};

type UserProfile = {
  userId: string;
  userName: string;
  imageURL: string;
};

type License = {
  licenseName: string;
  comments: string;
  licenseId: string;
  category: string;
  community: string;
  imageURL: string;
};

export default function PageWithHeaderFooterInput() {
  const [message, setMessage] = useState("");
  const [licenseId, setLicenseId] = useState<string | null>(null);
  const [chatLogs, setChatLogs] = useState<ChatLog[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [community, setCommunity] = useState("ヘッダータイトル");
  const [start, setStart] = useState(1);
  const [end, setEnd] = useState(10);
  const [hasMore, setHasMore] = useState(true);

  const mainRef = useRef<HTMLDivElement>(null);
  const endRef = useRef(end);
  const hasMoreRef = useRef(hasMore);
  const navigate = useNavigate();

  // リファレンス更新
  useEffect(() => { endRef.current = end; }, [end]);
  useEffect(() => { hasMoreRef.current = hasMore; }, [hasMore]);

  // licenseId取得
  useEffect(() => {
    const lid = getLicenseId();
    setLicenseId(lid);
  }, []);

  // licenseId でデータ取得
  useEffect(() => {
    if (!licenseId) return;
    fetchUsers();
    fetchLicenses();
    fetchLogs(start, end);
  }, [licenseId]);

  // start/end 変化時ログ追加取得
  useEffect(() => {
    if (licenseId) {
      fetchLogs(start, end);
    }
  }, [start, end]);

  // スクロールで追加読み込み
  useEffect(() => {
    const handleScroll = () => {
      const el = mainRef.current;
      if (!el || !hasMoreRef.current) return;

      if (el.scrollHeight - el.scrollTop - el.clientHeight < 100) {
        const nextStart = endRef.current + 1;
        const nextEnd = nextStart + 9;
        setStart(nextStart);
        setEnd(nextEnd);
      }
    };

    const el = mainRef.current;
    el?.addEventListener("scroll", handleScroll);
    return () => el?.removeEventListener("scroll", handleScroll);
  }, []);

  // データ取得関数群
  const fetchUsers = () => {
    fetch(`${BASE_URL}/users`)
      .then(res => res.json())
      .then(setUsers)
      .catch(console.error);
  };

  const fetchLicenses = () => {
    fetch(`${BASE_URL}/licenses`)
      .then(res => res.json())
      .then((data: License[]) => {
        const matched = data.find(l => l.licenseId === licenseId);
        if (matched) setCommunity(matched.community);
      })
      .catch(console.error);
  };

  const fetchLogs = (s: number, e: number) => {
    fetch(`${BASE_URL}/comunityTalk?lisenceId=${licenseId}&start=${s}&end=${e}`)
      .then(res => res.json())
      .then((data: ChatLog[]) => {
        if (data.length === 0) {
          setHasMore(false);
        } else {
          setChatLogs(prev => {
            const map = new Map<string, ChatLog>();
            [...prev, ...data].forEach(log => map.set(log.talkId, log));
            return Array.from(map.values());
          });
        }
      })
      .catch(console.error);
  };

  // UI操作
 const handleSend = () => {
  if (!message.trim()) return;

  const userId = localStorage.getItem("userId");
  if (!userId || !licenseId) return;

  const msg = message;
  setMessage("");

  fetch(`${BASE_URL}/uploadTalks?lisenceId=${encodeURIComponent(licenseId)}&userId=${encodeURIComponent(userId)}&content=${encodeURIComponent(msg)}`)
    .then(response => response.json())
    .then(data => {
      console.log("送信成功:", data);

      // 強制的にログを再取得する（ここがポイント）
      setChatLogs([]); // 一旦空にする
      fetchLogs(1, 10);
      setStart(1);
      setEnd(10);
      setHasMore(true);
    })
    .catch(error => {
      console.error("送信エラー:", error);
    });
};



  const atherprofile = (userId: string) => {
   const currentUserId = getUserId();
   console.log("画像がクリックされたユーザーID:", userId);
   if (userId === currentUserId) {
    navigate('/My_profile'); // 自分ならマイプロフィールへ
  } else {
    navigate(`/Others_profile?userId=${userId}`); // 他人なら他人プロフィールへ
  }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* ヘッダー */}
      <header className="fixed top-0 left-0 w-full h-14 bg-white shadow-md flex items-center justify-between px-4 z-50">
        <button
          onClick={() => window.history.back()}
          className="bg-blue-500 text-white px-3 py-1.5 rounded hover:bg-blue-600"
        >
          戻る
        </button>
        <h1 className="text-lg font-semibold text-center flex-1 truncate">
          {community}
        </h1>
        <button
          onClick={() => window.location.reload()}
          className="bg-green-500 text-white px-3 py-1.5 rounded hover:bg-green-600"
        >
          更新
        </button>
      </header>

      {/* チャットログ */}
      <main ref={mainRef} className="flex-1 mt-14 px-4 overflow-y-auto pb-54">
        {chatLogs.length > 0 ? (
          chatLogs.map(log => {
            const user = users.find(u => u.userId === log.userId);
            return (
              <div key={log.talkId} className="mb-4 flex items-start gap-3">
                <button onClick={() => atherprofile(log.userId)} className="flex-shrink-0 cursor-pointer">
                <img
                  src={user?.imageURL || "https://placehold.jp/40x40.png"}
                  alt="User Icon"
                  className="w-10 h-10 rounded-full object-cover"
                />
                </button>
                <div>
                  <div className="text-sm text-gray-700 font-semibold">
                    {user?.userName || "名無し"}
                    <span className="text-xs text-gray-400 ml-2">
                      {new Date(log.time).toLocaleString("ja-JP")}
                    </span>
                  </div>
                  <div className="text-base bg-gray-100 p-2 rounded-lg mt-1">
                    {log.content}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 mt-4">読み込み中またはログがありません。</p>
        )}
        {!hasMore && (
          <p className="text-center text-gray-400 my-4">これ以上のデータはありません</p>
        )}
      </main>

      {/* 入力欄 */}
      <div className="fixed bottom-20 left-0 w-full px-4 z-40">
        <div className="flex bg-white border border-gray-300 rounded-xl px-3 py-2 shadow-md mx-auto max-w-2xl mb-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="メッセージを入力..."
            className="flex-1 outline-none px-2"
          />
          <button
            onClick={handleSend}
            className="ml-2 bg-blue-500 text-white px-4 py-1.5 rounded-lg hover:bg-blue-600"
          >
            送信
          </button>
        </div>
      </div>
    </div>
  );
}
