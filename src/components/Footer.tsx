import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brown-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-saffron-400 mb-4">Tuljai Foods</h3>
            <p className="text-neutral-300 max-w-md">Bringing you the authentic taste of traditional Indian foods, made with love and natural ingredients. <br/> <em className='mt-2 block'>"Made with traditional care"</em></p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-neutral-300">
              <li><Link to="/" className="hover:text-saffron-400 transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-saffron-400 transition-colors">Products</Link></li>
              <li><Link to="/festival-order" className="hover:text-saffron-400 transition-colors">Festival Orders</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Stay Connected</h4>
            <p className="text-neutral-300 mb-4">Subscribe to our newsletter for updates and offers.</p>
            <form className="flex">
              <input type="email" placeholder="Your email" className="input-field bg-brown-800 border-brown-700 text-white"/>
              <button type="submit" className="btn-primary -ml-2">Subscribe</button>
            </form>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="hover:text-saffron-400 transition-colors"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <a href="#" className="hover:text-saffron-400 transition-colors"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
              <a href="#" className="hover:text-saffron-400 transition-colors"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg></a>
            </div>
          </div>
        </div>
        <div className="border-t border-brown-800 mt-12 pt-8 text-center text-neutral-400">
          <p>&copy; 2026 Tuljai Foods. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;