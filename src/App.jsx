import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StyleDetail from './pages/StyleDetail';
import NavbarComponent from './components/Navbar';
 


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans antialiased">
        {/* Top Navbar */}
        <NavbarComponent />
        
        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/style/:id" element={<StyleDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;