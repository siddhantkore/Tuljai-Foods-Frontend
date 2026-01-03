import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-primary-700">
            Tuljai Foods
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-neutral-700 hover:text-primary-600 transition-colors">
              Home
            </Link>
            <Link to="/products" className="text-neutral-700 hover:text-primary-600 transition-colors">
              Products
            </Link>
            <Link to="/festival-order" className="text-neutral-700 hover:text-primary-600 transition-colors">
              Festival Orders
            </Link>
            <Link to="/about" className="text-neutral-700 hover:text-primary-600 transition-colors">
              About Us
            </Link>
            <Link to="/contact" className="text-neutral-700 hover:text-primary-600 transition-colors">
              Contact
            </Link>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <Link to="/profile" className="text-neutral-700 hover:text-primary-600">
              Profile
            </Link>
            <Link to="/cart" className="text-neutral-700 hover:text-primary-600">
              Cart (0)
            </Link>
            <button className="btn-primary">
              Login
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;