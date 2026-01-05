import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useCartStore from '../store/cart.store';

const Header: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cartItems = useCartStore((state) => state.items);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = sessionStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="text-3xl font-bold text-primary-700">
            Tuljai Foods
          </Link>

          <nav className="hidden md:flex items-center space-x-6 text-lg">
            <Link to="/" className="text-neutral-700 hover:text-primary-600 transition-colors pb-1 border-b-2 border-transparent hover:border-primary-600">Home</Link>
            <Link to="/products" className="text-neutral-700 hover:text-primary-600 transition-colors pb-1 border-b-2 border-transparent hover:border-primary-600">Products</Link>
            <Link to="/festival-order" className="text-neutral-700 hover:text-primary-600 transition-colors pb-1 border-b-2 border-transparent hover:border-primary-600">Festival Orders</Link>
            <Link to="/track-order" className="text-neutral-700 hover:text-primary-600 transition-colors pb-1 border-b-2 border-transparent hover:border-primary-600">Track Order</Link>
          </nav>

          <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-neutral-700 hover:text-primary-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
              </button>
            </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/cart" className="relative text-neutral-700 hover:text-primary-600 p-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              <span className="absolute top-0 right-0 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartItems.reduce((acc, item) => acc + item.quantity, 0)}</span>
            </Link>
            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 text-neutral-700 hover:text-primary-600">
                  <span>{user.name}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</Link>
                  {user.role === 'ADMIN' && <Link to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Admin Panel</Link>}
                  <button onClick={handleLogout} className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Logout</button>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login" className="btn-secondary">Login</Link>
                <Link to="/register" className="btn-primary">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    {isMobileMenuOpen && (
        <div className="md:hidden absolute top-0 left-0 w-full h-screen bg-white z-50 p-8">
          <div className="flex justify-between items-center mb-12">
            <span className="text-2xl font-bold text-primary-700">Menu</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-neutral-700 hover:text-primary-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <nav className="flex flex-col space-y-6 text-xl">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-neutral-700 hover:text-primary-600">Home</Link>
            <Link to="/products" onClick={() => setIsMobileMenuOpen(false)} className="text-neutral-700 hover:text-primary-600">Products</Link>
            <Link to="/festival-order" onClick={() => setIsMobileMenuOpen(false)} className="text-neutral-700 hover:text-primary-600">Festival Orders</Link>
            <Link to="/track-order" onClick={() => setIsMobileMenuOpen(false)} className="text-neutral-700 hover:text-primary-600">Track Order</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;