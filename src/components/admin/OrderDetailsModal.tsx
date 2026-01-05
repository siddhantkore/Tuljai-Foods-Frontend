import React from 'react';
import type { Order } from '../../types';

interface Props {
  order: Order;
  onClose: () => void;
}

const OrderDetailsModal: React.FC<Props> = ({ order, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
        <h2 className="text-xl font-bold mb-4 text-brown-800">Order Details #{order.id}</h2>
        <div className="space-y-4 text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-gray-600">Customer</h3>
              <p>{order.user?.name}</p>
              <p>{order.user?.email}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-600">Shipping Address</h3>
              <p>{order.address}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-600">Order Date</h3>
              <p>{new Date(order.orderDate).toLocaleString()}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-600">Total Amount</h3>
              <p className="font-bold text-lg">₹{order.totalAmount}</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-600 mb-2">Items</h3>
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {order.orderItems?.map(item => (
                    <tr key={item.id}>
                      <td className="px-4 py-2">{item.product.name}</td>
                      <td className="px-4 py-2">{item.quantity}</td>
                      <td className="px-4 py-2">₹{item.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <button onClick={onClose} className="btn-secondary mt-4">Close</button>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
