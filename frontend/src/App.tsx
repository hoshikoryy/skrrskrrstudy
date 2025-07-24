import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Login from './components/login.tsx';
import TaskList from './components/taskcontents.tsx';
import TaskProgress from './components/taskprogress.tsx';
import LicenseChoice from './components/license_choice.tsx';
import Profile from './components/IDcheck.tsx';
import Community from './components/Community_List.tsx';
import My_profile from './components/My_profile.tsx'
import Others_profile from './components/Others_profile.tsx'


const navItems = [
  { path: '/', label: 'ログイン' },
  { path: '/License_choice', label: '資格選択' },
  { path: '/about', label: 'タスクリスト' },
  { path: '/task', label: 'タスク進捗' },
  { path: '/Community_List', label: 'コミュニティ' },
  { path: '/My_profile', label: 'マイプロフィール' },
  { path: '/IDcheck', label: 'ユーザID' },
  { path: '/Others_profile', label: '他の人のプロフィール' },
];

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white font-sans text-gray-800">
        {/* ナビゲーションバー */}
        <nav className="bg-white shadow-md py-4 px-6 mb-8">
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

        {/* ルート表示部分 */}
        <main className="px-4">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/License_choice" element={<LicenseChoice />} />
            <Route path="/about" element={<TaskList />} />
            <Route path="/task" element={<TaskProgress />} />
            <Route path="/IDcheck" element={<Profile  />} />
            <Route path="/Community_List" element={<Community  />} />
            <Route path="/My_profile" element={<My_profile  />} />
            <Route path="/Others_profile" element={<Others_profile  />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
