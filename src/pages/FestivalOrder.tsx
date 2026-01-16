import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import type { Product } from '../types';

const FestivalOrder: React.FC = () => {
  const [step, setStep] = useState(1);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [occasion, setOccasion] = useState('');
  const [cart, setCart] = useState<Record<number, number>>({});

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/products?category=HANDMADE_SWEETS`);
        setProducts(response.data.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  const handleQuantityChange = (productId: number, quantity: number) => {
    setCart(prev => ({ ...prev, [productId]: Math.max(0, quantity) }));
  };

  const selectedProducts = products.filter(p => cart[p.id] > 0);
  const totalAmount = selectedProducts.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  const handleSubmit = async () => {
    try {
      const token = sessionStorage.getItem('token');
      await axios.post(`${API_BASE_URL}/api/orders/festival`, {
        deliveryDate: selectedDate,
        occasion,
        items: selectedProducts.map(p => ({ productId: p.id, quantity: cart[p.id] })),
      }, { headers: { Authorization: `Bearer ${token}` } });
      alert('Order placed successfully!');
      setStep(4);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-center mb-12 text-brown-800">Festival & Occasion Orders</h1>
      <div className="card p-8">
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Step 1: Select Date & Occasion</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="input-field" min={new Date().toISOString().split('T')[0]} />
              <select value={occasion} onChange={e => setOccasion(e.target.value)} className="input-field">
                <option value="">Select Occasion</option>
                <option value="diwali">Diwali</option>
                <option value="holi">Holi</option>
              </select>
            </div>
            <button onClick={() => setStep(2)} disabled={!selectedDate} className="btn-primary mt-8 w-full">Next</button>
          </div>
        )}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Step 2: Choose Your Sweets</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(p => (
                <div key={p.id} className="card">
                  <img src={p.media && p.media.length > 0 ? p.media[0].url : '/placeholder.jpg'} alt={p.name} className="w-full h-40 object-cover rounded-lg mb-4" />
                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="text-lg font-bold text-primary-600">₹{p.price}</p>
                  <div className="flex items-center gap-2 mt-4">
                    <button onClick={() => handleQuantityChange(p.id, (cart[p.id] || 0) - 1)} className="btn-secondary px-2 py-1">-</button>
                    <span className="w-12 text-center">{cart[p.id] || 0}</span>
                    <button onClick={() => handleQuantityChange(p.id, (cart[p.id] || 0) + 1)} className="btn-secondary px-2 py-1">+</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-8">
              <button onClick={() => setStep(1)} className="btn-secondary">Back</button>
              <button onClick={() => setStep(3)} disabled={selectedProducts.length === 0} className="btn-primary">Review Order</button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Step 3: Review Your Order</h2>
            <p><strong>Date:</strong> {new Date(selectedDate).toLocaleDateString()}</p>
            <p><strong>Occasion:</strong> {occasion}</p>
            <ul className="divide-y my-6">
              {selectedProducts.map(p => (
                <li key={p.id} className="py-4 flex justify-between items-center">
                  <span>{p.name} x {cart[p.id]}</span>
                  <span>₹{p.price * cart[p.id]}</span>
                </li>
              ))}
            </ul>
            <p className="text-xl font-bold text-right">Total: ₹{totalAmount}</p>
            <div className="flex justify-between mt-8">
              <button onClick={() => setStep(2)} className="btn-secondary">Back</button>
              <button onClick={handleSubmit} className="btn-primary">Confirm & Place Order</button>
            </div>
          </div>
        )}
        {step === 4 && (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-green-600 mb-4">Thank You!</h2>
            <p>Your festival order has been placed successfully.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FestivalOrder;