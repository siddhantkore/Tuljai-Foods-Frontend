import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ShipmentModal from '../components/admin/ShipmentModal';
import UpdateShipmentStatusModal from '../components/admin/UpdateShipmentStatusModal';

interface Shipment {
  id: number;
  orderId: number;
  carrierId: number;
  trackingNumber: string;
  status: string;
}

const AdminShipments: React.FC = () => {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [createFormData, setCreateFormData] = useState({ orderId: '', carrierId: '', trackingNumber: '' });
  const [updateFormData, setUpdateFormData] = useState({ status: '', location: '' });

  useEffect(() => {
    fetchShipments();
  }, []);

  const fetchShipments = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/shipments', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setShipments(response.data.data);
    } catch (error) {
      console.error('Error fetching shipments:', error);
    } finally {
      setLoading(false);
    }
  };

    const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/shipments', createFormData, { headers: { Authorization: `Bearer ${token}` } });
      fetchShipments();
      setShowCreateModal(false);
    } catch (error) {
      console.error('Error creating shipment:', error);
    }
  };

  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedShipment) return;
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/shipments/${selectedShipment.id}`, updateFormData, { headers: { Authorization: `Bearer ${token}` } });
      fetchShipments();
      setShowUpdateModal(false);
    } catch (error) {
      console.error('Error updating shipment:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-brown-800">Shipment Management</h1>
        <button onClick={() => setShowCreateModal(true)} className="btn-primary">Create Shipment</button>
      </div>
      <ShipmentModal show={showCreateModal} onClose={() => setShowCreateModal(false)} onSubmit={handleCreateSubmit} formData={createFormData} setFormData={setCreateFormData} />
      <UpdateShipmentStatusModal show={showUpdateModal} onClose={() => setShowUpdateModal(false)} onSubmit={handleUpdateSubmit} formData={updateFormData} setFormData={setUpdateFormData} />
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-brown-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Carrier ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Tracking Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {shipments.map((shipment) => (
                <tr key={shipment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{shipment.orderId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{shipment.carrierId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{shipment.trackingNumber}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{shipment.status}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => { setSelectedShipment(shipment); setShowUpdateModal(true); }} className="text-saffron-600 hover:text-saffron-900">Update Status</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminShipments;
