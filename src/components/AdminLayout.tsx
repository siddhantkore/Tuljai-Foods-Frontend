import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Admin Header */}
      <header className="bg-brown-800 text-white shadow-lg relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <Link to="/admin" className="text-xl font-bold text-saffron-400">
                Tuljai Foods Admin
              </Link>
              <nav className="hidden md:flex space-x-6 text-white">
                <Link
                  to="/admin"
                  className="admin-nav-link text-white font-medium"
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/products"
                  className="admin-nav-link"
                >
                  Products
                </Link>
                <Link
                  to="/admin/categories"
                  className="admin-nav-link"
                >
                  Categories
                </Link>
                <Link
                  to="/admin/discounts"
                  className="admin-nav-link"
                >
                  Discounts
                </Link>
                <Link
                  to="/admin/orders"
                  className="admin-nav-link"
                >
                  Orders
                </Link>
                <Link
                  to="/admin/festival-orders"
                  className="admin-nav-link"
                >
                  Festival Orders
                </Link>
                <Link
                  to="/admin/users"
                  className="admin-nav-link"
                >
                  Users
                </Link>
                <Link
                  to="/admin/carriers"
                  className="admin-nav-link"
                >
                  Carriers
                </Link>
                <Link
                  to="/admin/shipments"
                  className="admin-nav-link"
                >
                  Shipments
                </Link>
                <Link
                  to="/admin/analytics"
                  className="admin-nav-link"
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