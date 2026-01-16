import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../../config';

interface Order {
  id: number;
}

interface Carrier {
  id: number;
  name: string;
}

interface ShipmentModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  formData: any;
  setFormData: (data: any) => void;
}

const ShipmentModal: React.FC<ShipmentModalProps> = ({ show, onClose, onSubmit, formData, setFormData }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [carriers, setCarriers] = useState<Carrier[]>([]);

  useEffect(() => {
    if (show) {
      const fetchData = async () => {
        const token = sessionStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        try {
          const [ordersRes, carriersRes] = await Promise.all([
            axios.get(`${API_BASE_URL}/api/orders/admin`, config),
            axios.get(`${API_BASE_URL}/api/carriers`, config),
          ]);
          setOrders(ordersRes.data.data);
          setCarriers(carriersRes.data.data);
        } catch (error) {
          console.error('Error fetching orders or carriers:', error);
        }
      };
      fetchData();
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-brown-800">Create New Shipment</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Order</label>
            <select required value={formData.orderId} onChange={(e) => setFormData({ ...formData, orderId: e.target.value })} className="input-field">
              <option value="">Select an Order</option>
              {orders.map(order => (
                <option key={order.id} value={order.id}>Order #{order.id}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Carrier</label>
            <select required value={formData.carrierId} onChange={(e) => setFormData({ ...formData, carrierId: e.target.value })} className="input-field">
              <option value="">Select a Carrier</option>
              {carriers.map(carrier => (
                <option key={carrier.id} value={carrier.id}>{carrier.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tracking Number</label>
            <input type="text" required value={formData.trackingNumber} onChange={(e) => setFormData({ ...formData, trackingNumber: e.target.value })} className="input-field" />
          </div>
          <div className="flex space-x-3 pt-4">
            <button type="submit" className="flex-1 btn-primary">Create Shipment</button>
            <button type="button" onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ShipmentModal;
