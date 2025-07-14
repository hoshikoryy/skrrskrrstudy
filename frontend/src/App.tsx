import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './components/login.tsx';
import TaskList from './components/taskcontents.tsx';
import TaskProgress from './components/taskprogress.tsx';
import License_choice from './components/license_choice.tsx';
// import About from './About'; 

function App() {
  return (
    <Router>
      <div className="p-4">
        <nav className="space-x-4 mb-4">
          <Link to="/login" className="text-blue-500 hover:underline">login</Link>
          <Link to="/about" className="text-blue-500 hover:underline">About</Link>
          <Link to="/task" className="text-blue-500 hover:underline">task</Link>
          <Link to="/License_choice" className="text-blue-500 hover:underline">Licence_choice</Link>
        </nav>

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<TaskList />} />
          <Route path="/task" element={<TaskProgress />} />
          <Route path="/License_choice" element={<License_choice />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
