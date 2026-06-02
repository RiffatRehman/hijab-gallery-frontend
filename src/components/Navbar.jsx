import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function NavbarComponent() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-gray-100 shadow-xs px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo Element */}
        <Link to="/" className="flex items-center gap-2 no-underline group">
          <span className="text-2xl filter drop-shadow-sm">RoyalLOOk</span>
          <span className="text-xl font-extrabold tracking-tight bg-linear-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent group-hover:from-purple-700 group-hover:to-indigo-700 transition duration-300">
            Hijab Gallery
          </span>
        </Link>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4 animate-fade-in">
              <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full">
                ✨ Hi, <strong className="text-gray-900 font-semibold">{user.name}</strong>
              </span>
              <button 
                onClick={handleLogout}
                className="cursor-pointer rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-600 hover:shadow-md active:scale-95 transition-all duration-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link 
                to="/login" 
                className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-gray-900 active:scale-95 transition-all duration-200 no-underline"
              >
                Sign In
              </Link>
              <Link 
                to="/signup" 
                className="cursor-pointer rounded-xl bg-linear-to-r from-purple-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:from-purple-700 hover:to-indigo-700 hover:shadow-purple-200 hover:shadow-md active:scale-95 transition-all duration-200 no-underline"
              >
                Create Account
              </Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}