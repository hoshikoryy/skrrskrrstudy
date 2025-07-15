import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Login from './components/login.tsx';
import TaskList from './components/taskcontents.tsx';
import TaskProgress from './components/taskprogress.tsx';
import License_choice from './components/license_choice.tsx';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white font-sans text-gray-800">
        {/* Navigation */}
        <nav className="bg-white shadow-md py-4 px-6 mb-8">
          <ul className="flex justify-center space-x-6 text-sm font-medium">
            <li>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive
                    ? "text-white bg-blue-500 px-4 py-2 rounded-full shadow"
                    : "text-blue-600 hover:text-blue-800 hover:underline"
                }
              >
                ログイン
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "text-white bg-blue-500 px-4 py-2 rounded-full shadow"
                    : "text-blue-600 hover:text-blue-800 hover:underline"
                }
              >
                タスクリスト
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/task"
                className={({ isActive }) =>
                  isActive
                    ? "text-white bg-blue-500 px-4 py-2 rounded-full shadow"
                    : "text-blue-600 hover:text-blue-800 hover:underline"
                }
              >
                タスク進捗
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/License_choice"
                className={({ isActive }) =>
                  isActive
                    ? "text-white bg-blue-500 px-4 py-2 rounded-full shadow"
                    : "text-blue-600 hover:text-blue-800 hover:underline"
                }
              >
                資格選択
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Routes */}
        <main className="px-4">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<TaskList />} />
            <Route path="/task" element={<TaskProgress />} />
            <Route path="/License_choice" element={<License_choice />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
