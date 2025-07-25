import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Login from './components/login.tsx';
import TaskList from './components/taskcontents.tsx';
import TaskProgress from './components/taskprogress.tsx';
import LicenseChoice from './components/license_choice.tsx';
import Profile from './components/IDcheck.tsx';
import PageWithFooterAndInput from './components/chat.tsx';
<<<<<<< Updated upstream
=======
import Community from './components/Community_List.tsx';
import Profile from './components/IDcheck.tsx';
>>>>>>> Stashed changes

// ナビゲーション（上部）項目
const navItems = [
  { path: '/', label: 'ログイン' },
  { path: '/License_choice', label: '資格選択' },
  { path: '/about', label: 'タスクリスト' },
  { path: '/task', label: 'タスク進捗' },
  { path: '/IDcheck', label: 'ユーザID' },
  { path: '/chat', label: 'チャット' },
];

// フッター（下部）項目
const footerItems = [
  { to: '/', icon: '🏠', label: 'ホーム' },
  { to: '/License_choice', icon: '📚', label: '資格' },
  { to: '/task', icon: '📈', label: '進捗' },
  { to: '/IDcheck', icon: '👤', label: 'ID' },
];

// フッターアイテム表示用コンポーネント
function FooterNavItem({ to, icon, label }: { to: string; icon: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }: { isActive: boolean }) =>
        `flex flex-col items-center text-xs transition-all ${
          isActive ? 'text-blue-600 font-semibold' : 'text-gray-500 hover:text-blue-500'
        }`
      }
    >
      <span className="text-xl">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}

export default function App() {
  return (
    <Router>
<<<<<<< Updated upstream
  <div className="h-screen overflow-hidden bg-gradient-to-br from-blue-50 to-white font-sans text-gray-800">
    
    {/* ヘッダー */}
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md py-4 px-6 z-50">
      <ul className="flex justify-center space-x-6 text-sm font-medium">
        {navItems.map(({ path, label }) => (
          <li key={path}>
            <NavLink
              to={path}
              className={({ isActive }: { isActive: boolean }) =>
                isActive
                  ? 'text-white bg-blue-500 px-4 py-2 rounded-full shadow'
                  : 'text-blue-600 hover:text-blue-800 hover:underline'
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>

    {/* メイン */}
    <main className="pt-[50px] pb-[42px] h-[calc(100vh-50px-42px)] px-4 overflow-hidden">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/License_choice" element={<LicenseChoice />} />
        <Route path="/about" element={<TaskList />} />
        <Route path="/task" element={<TaskProgress />} />
        <Route path="/IDcheck" element={<Profile />} />
        <Route path="/chat" element={<PageWithFooterAndInput />} />
      </Routes>
    </main>

    {/* フッター */}
    <footer className="fixed bottom-0 left-0 w-full bg-white border-t shadow-inner dark:bg-gray-900 dark:border-gray-700 z-40">
      <nav className="grid grid-cols-4 text-center py-2">
        {footerItems.map((item) => (
          <FooterNavItem key={item.to} {...item} />
        ))}
      </nav>
    </footer>
  </div>
</Router>
=======
      <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-blue-50 to-white font-sans text-gray-800">
        {/* ヘッダー */}
        <nav className="fixed top-0 left-0 w-full bg-white shadow-md py-4 px-6 z-50">
          <ul className="flex justify-center space-x-6 text-sm font-medium">
            {navItems.map(({ path, label }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className={({ isActive }: { isActive: boolean }) =>
                    isActive
                      ? 'text-white bg-blue-500 px-4 py-2 rounded-full shadow'
                      : 'text-blue-600 hover:text-blue-800 hover:underline'
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* メイン */}
        <main className="pt-[50px] pb-[42px] h-[calc(100vh-50px-42px)] px-4 overflow-hidden">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/License_choice" element={<LicenseChoice />} />
            <Route path="/about" element={<TaskList />} />
            <Route path="/task" element={<TaskProgress />} />
            <Route path="/IDcheck" element={<Profile />} />
            <Route path="/chat" element={<PageWithFooterAndInput />} />
            <Route path="/Community_List" element={<Community />} />
          </Routes>
        </main>
>>>>>>> Stashed changes

  );
}
