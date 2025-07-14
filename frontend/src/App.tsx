import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './components/login.tsx';
import UserRegistrationForm from './components/UserRegistrationForm.tsx';
import License_choice from './components/license_choice.tsx';



// import About from './About'; 

function App() {
  return (
    <Router>
      <div className="p-4">
        <nav className="space-x-4 mb-4">
          <Link to="/login" className="text-blue-500 hover:underline">login</Link>
          <Link to="/about" className="text-blue-500 hover:underline">About</Link>
          <Link to="/license" className="text-blue-500 hover:underline">License</Link>

        </nav>

        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<UserRegistrationForm />} />
          <Route path="/license" element={<License_choice />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
