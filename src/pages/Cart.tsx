import React from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  orderDate?: string;
}

const Cart: React.FC = () => {
  // Mock cart data
  const cartItems: CartItem[] = [
    {
      id: 1,
      name: 'Organic Wheat Atta',
      price: 250,
      quantity: 2,
      image: '/placeholder.jpg',
    },
    {
      id: 2,
      name: 'Handmade Ladoo',
      price: 150,
      quantity: 1,
      image: '/placeholder.jpg',
      orderDate: '2026-01-15',
    },
  ];

  const updateQuantity = (id: number, quantity: number) => {
    // TODO: Implement quantity update
    console.log('Update quantity:', id, quantity);
  };

  const removeItem = (id: number) => {
    // TODO: Implement item removal
    console.log('Remove item:', id);
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl text-neutral-600 mb-4">Your cart is empty</p>
          <a href="/products" className="btn-primary">
            Continue Shopping
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="card flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-neutral-600">₹{item.price}</p>
                  {item.orderDate && (
                    <p className="text-sm text-primary-600">
                      Order Date: {new Date(item.orderDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="btn-secondary px-3 py-1"
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="btn-secondary px-3 py-1"
                  >
                    +
                  </button>
                </div>
                <span className="font-semibold">₹{item.price * item.quantity}</span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>₹50</span>
              </div>
            </div>

            <div className="border-t pt-4 mb-6">
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span>₹{totalAmount + 50}</span>
              </div>
            </div>

            <button className="btn-primary w-full py-3">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;