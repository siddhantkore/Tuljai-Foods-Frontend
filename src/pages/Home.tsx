import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const categories = [
    { name: 'Handmade Sweets', icon: '🍬', description: 'Traditional sweets for festivals' },
    { name: 'Snacks', icon: '🥜', description: 'Healthy and delicious snacks' },
    { name: 'Pulses & Grains', icon: '🌾', description: 'Premium quality grains' },
    { name: 'Natural Oils', icon: '🫒', description: 'Cold-pressed oils' },
    { name: 'Traditional Products', icon: '🌿', description: 'Herbs and traditional items' },
  ];

  const featuredProducts = [
    { id: 1, name: 'Organic Wheat Atta', price: 250, rating: 4.5, reviews: 128, image: '/placeholder.jpg' },
    { id: 2, name: 'Handmade Ladoo', price: 150, rating: 4.8, reviews: 89, image: '/placeholder.jpg' },
    { id: 3, name: 'Cold Pressed Oil', price: 350, rating: 4.7, reviews: 156, image: '/placeholder.jpg' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-50 to-secondary-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-6">
              Pure • Handmade • Traditional Foods
            </h1>
            <p className="text-xl text-neutral-600 mb-8 max-w-2xl mx-auto">
              Discover the authentic taste of traditional Indian foods, made with love and natural ingredients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-primary px-8 py-3">
                Shop Now
              </Link>
              <Link to="/festival-order" className="btn-secondary px-8 py-3">
                Order for Festival
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category, index) => (
              <div key={index} className="card text-center hover:scale-105 transition-transform">
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="font-semibold mb-2">{category.name}</h3>
                <p className="text-sm text-neutral-600">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Festival Banner */}
      <section className="bg-accent-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Pre-Order for Festivals & Special Occasions</h2>
          <p className="text-neutral-600 mb-6">Plan ahead for your celebrations with our traditional sweets and delicacies</p>
          <Link to="/festival-order" className="btn-primary">
            Order Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Best Sellers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
                <h3 className="font-semibold mb-2">{product.name}</h3>
                <div className="flex items-center mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-neutral-300'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-neutral-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
                <p className="text-lg font-bold text-primary-600 mb-4">₹{product.price}</p>
                <div className="flex gap-2 mt-4">
                  <button
                    className="btn-primary w-full"
                    onClick={() => console.log(`Product ${product.id} added to cart`)}
                  >
                    Add to Cart
                  </button>
                  <Link to="/festival-order" className="btn-secondary w-full text-center">
                    Order for Date
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="font-semibold mb-2">100% Natural</h3>
              <p className="text-neutral-600">All our products are made from natural, organic ingredients</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">👐</div>
              <h3 className="font-semibold mb-2">Handmade</h3>
              <p className="text-neutral-600">Traditional recipes prepared with care by skilled artisans</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🚫</div>
              <h3 className="font-semibold mb-2">No Preservatives</h3>
              <p className="text-neutral-600">Pure and fresh products without any artificial additives</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;