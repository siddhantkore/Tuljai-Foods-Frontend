import React, { useState } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const FestivalOrder: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [occasion, setOccasion] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);

  // Mock products for festival orders
  const festivalProducts = [
    { id: 1, name: 'Handmade Ladoo', price: 150, category: 'sweets' },
    { id: 2, name: 'Traditional Barfi', price: 200, category: 'sweets' },
    { id: 3, name: 'Festival Snacks Pack', price: 300, category: 'snacks' },
  ];

  const addProduct = (product: Omit<Product, 'quantity'>) => {
    const existing = selectedProducts.find(p => p.id === product.id);
    if (existing) {
      setSelectedProducts(prev =>
        prev.map(p =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      );
    } else {
      setSelectedProducts(prev => [...prev, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      setSelectedProducts(prev => prev.filter(p => p.id !== id));
    } else {
      setSelectedProducts(prev =>
        prev.map(p => p.id === id ? { ...p, quantity } : p)
      );
    }
  };

  const totalAmount = selectedProducts.reduce((sum, product) => sum + product.price * product.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Festival & Occasion Orders</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Order Form */}
        <div className="space-y-6">
          {/* Date Selection */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Select Date</h2>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="input-field"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Occasion Selection */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Occasion</h2>
            <select
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="input-field"
            >
              <option value="">Select Occasion</option>
              <option value="diwali">Diwali</option>
              <option value="holi">Holi</option>
              <option value="wedding">Wedding</option>
              <option value="birthday">Birthday</option>
              <option value="custom">Custom Event</option>
            </select>
          </div>

          {/* Product Selection */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Select Products</h2>
            <div className="space-y-4">
              {festivalProducts.map((product) => (
                <div key={product.id} className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg">
                  <div>
                    <h3 className="font-medium">{product.name}</h3>
                    <p className="text-sm text-neutral-600">₹{product.price}</p>
                  </div>
                  <button
                    onClick={() => addProduct(product)}
                    className="btn-primary"
                  >
                    Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          {selectedDate && (
            <p className="mb-4">
              <span className="font-medium">Date:</span> {new Date(selectedDate).toLocaleDateString()}
            </p>
          )}

          {occasion && (
            <p className="mb-4">
              <span className="font-medium">Occasion:</span> {occasion}
            </p>
          )}

          <div className="space-y-4 mb-6">
            {selectedProducts.map((product) => (
              <div key={product.id} className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="text-sm text-neutral-600">₹{product.price} each</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(product.id, product.quantity - 1)}
                    className="btn-secondary px-2 py-1 text-sm"
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{product.quantity}</span>
                  <button
                    onClick={() => updateQuantity(product.id, product.quantity + 1)}
                    className="btn-secondary px-2 py-1 text-sm"
                  >
                    +
                  </button>
                </div>
                <span className="font-medium ml-4">₹{product.price * product.quantity}</span>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>

          <button
            className="btn-primary w-full mt-6 py-3"
            disabled={!selectedDate || selectedProducts.length === 0}
          >
            Place Festival Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default FestivalOrder;