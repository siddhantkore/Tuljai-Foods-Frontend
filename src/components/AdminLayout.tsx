import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Admin Header */}
      <header className="bg-brown-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link to="/admin" className="text-xl font-bold text-saffron-400">
                Tuljai Foods Admin
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link
                  to="/admin"
                  className="hover:text-saffron-400 transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/products"
                  className="hover:text-saffron-400 transition-colors"
                >
                  Products
                </Link>
                <Link
                  to="/admin/orders"
                  className="hover:text-saffron-400 transition-colors"
                >
                  Orders
                </Link>
                <Link
                  to="/admin/users"
                  className="hover:text-saffron-400 transition-colors"
                >
                  Users
                </Link>
                <Link
                  to="/admin/carriers"
                  className="hover:text-saffron-400 transition-colors"
                >
                  Carriers
                </Link>
                <Link
                  to="/admin/shipments"
                  className="hover:text-saffron-400 transition-colors"
                >
                  Shipments
                </Link>
                <Link
                  to="/admin/analytics"
                  className="hover:text-saffron-400 transition-colors"
                >
                  Analytics
                </Link>
              </nav>
            </div>
            <button
              onClick={handleLogout}
              className="bg-saffron-600 hover:bg-saffron-700 px-4 py-2 rounded-md transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Admin Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;