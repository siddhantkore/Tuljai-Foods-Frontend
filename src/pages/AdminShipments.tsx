import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import type { Shipment } from '../types';
import ShipmentModal from '../components/admin/ShipmentModal';
import UpdateShipmentStatusModal from '../components/admin/UpdateShipmentStatusModal';

const AdminShipments: React.FC = () => {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [createFormData, setCreateFormData] = useState({ orderId: '', carrierId: '', trackingNumber: '' });
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [updateFormData, setUpdateFormData] = useState({ status: '', location: '' });

  useEffect(() => {
    fetchShipments();
  }, [currentPage, statusFilter]);

  const fetchShipments = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '10',
        status: statusFilter,
      });
      const response = await axios.get(`${API_BASE_URL}/api/shipments`, {
        headers: { Authorization: `Bearer ${token}` },
        params,
      });
      setShipments(response.data.data);
      setTotalPages(response.data.pagination.pages);
    } catch (error) {
      console.error('Error fetching shipments:', error);
    } finally {
      setLoading(false);
    }
  };

    const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = sessionStorage.getItem('token');
      await axios.post(`${API_BASE_URL}/api/shipments`, createFormData, { headers: { Authorization: `Bearer ${token}` } });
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
      const token = sessionStorage.getItem('token');
      await axios.put(`${API_BASE_URL}/api/shipments/${selectedShipment.id}`, updateFormData, { headers: { Authorization: `Bearer ${token}` } });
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
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field md:w-48"
        >
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="IN_TRANSIT">In Transit</option>
          <option value="DELIVERED">Delivered</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>
      <ShipmentModal show={showCreateModal} onClose={() => setShowCreateModal(false)} onSubmit={handleCreateSubmit} formData={createFormData} setFormData={setCreateFormData} />
      <UpdateShipmentStatusModal show={showUpdateModal} onClose={() => setShowUpdateModal(false)} onSubmit={handleUpdateSubmit} formData={updateFormData} setFormData={setUpdateFormData} />
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-brown-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Carrier</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Tracking #</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {shipments.map((shipment) => (
                <tr key={shipment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{shipment.orderId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{shipment.Order?.user?.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{shipment.Carrier?.name}</td>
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
        {totalPages > 1 && (
          <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
            <div className="flex items-center justify-between">
              <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="btn-secondary">Previous</button>
              <span>Page {currentPage} of {totalPages}</span>
              <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="btn-secondary">Next</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminShipments;
