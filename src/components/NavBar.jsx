import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavBar = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();        // clears session
    navigate('/');   // redirect to home page
  };

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center max-w-[1440px] mx-auto">
      <Link to="/" className="font-bold text-xl text-blue-600">TicketApp</Link>
      <div className="space-x-4">
        {token ? (
          <>
            <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
            <Link to="/tickets" className="text-gray-700 hover:text-blue-600">Tickets</Link>
            <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/auth/login" className="text-gray-700 hover:text-blue-600">Login</Link>
            <Link to="/auth/signup" className="text-gray-700 hover:text-blue-600">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
