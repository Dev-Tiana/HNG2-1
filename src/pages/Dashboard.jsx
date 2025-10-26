import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { getTickets } from '../utils/ticketService';

const Dashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const tickets = getTickets();

  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    in_progress: tickets.filter(t => t.status === 'in_progress').length,
    closed: tickets.filter(t => t.status === 'closed').length
  };

  const handleLogout = () => {
    logout();
    navigate('/auth/login');
  };

  return (
    <div className="max-w-[1440px] mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded">Logout</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card bg-white p-4 rounded shadow">Total Tickets: {stats.total}</div>
        <div className="card bg-green-100 p-4 rounded shadow">Open: {stats.open}</div>
        <div className="card bg-amber-100 p-4 rounded shadow">In Progress: {stats.in_progress}</div>
        <div className="card bg-gray-200 p-4 rounded shadow">Closed: {stats.closed}</div>
      </div>
      <Link to="/tickets" className="mt-6 inline-block bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700">Manage Tickets</Link>
    </div>
  );
};

export default Dashboard;
