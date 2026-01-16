import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import CarrierModal from '../components/admin/CarrierModal';

interface Carrier {
  id: number;
  name: string;
  contactEmail: string;
  contactPhone: string;
  trackingUrl: string;
}

const AdminCarriers: React.FC = () => {
  const [carriers, setCarriers] = useState<Carrier[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCarrier, setEditingCarrier] = useState<Carrier | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    contactEmail: '',
    contactPhone: '',
    trackingUrl: '',
  });

  useEffect(() => {
    fetchCarriers();
  }, []);

  const fetchCarriers = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const response = await axios.get(`${API_BASE_URL}/api/carriers`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCarriers(response.data.data);
    } catch (error) {
      console.error('Error fetching carriers:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      contactEmail: '',
      contactPhone: '',
      trackingUrl: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = sessionStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (editingCarrier) {
        await axios.put(`${API_BASE_URL}/api/carriers/${editingCarrier.id}`, formData, config);
      } else {
        await axios.post(`${API_BASE_URL}/api/carriers`, formData, config);
      }

      fetchCarriers();
      setShowModal(false);
      setEditingCarrier(null);
      resetForm();
    } catch (error) {
      console.error('Error saving carrier:', error);
    }
  };

  const handleEdit = (carrier: Carrier) => {
    setEditingCarrier(carrier);
    setFormData({
      name: carrier.name,
      contactEmail: carrier.contactEmail,
      contactPhone: carrier.contactPhone,
      trackingUrl: carrier.trackingUrl,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this carrier?')) {
      try {
        const token = sessionStorage.getItem('token');
        await axios.delete(`${API_BASE_URL}/api/carriers/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchCarriers();
      } catch (error) {
        console.error('Error deleting carrier:', error);
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-brown-800">Carrier Management</h1>
        <button
          onClick={() => {
            setEditingCarrier(null);
            resetForm();
            setShowModal(true);
          }}
          className="btn-primary"
        >
          Add New Carrier
        </button>
      </div>
      <CarrierModal
        show={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingCarrier(null);
          resetForm();
        }}
        onSubmit={handleSubmit}
        editingCarrier={editingCarrier}
        formData={formData}
        setFormData={setFormData}
      />
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-brown-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Tracking URL</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {carriers.map((carrier) => (
                <tr key={carrier.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{carrier.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{carrier.contactEmail}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{carrier.contactPhone}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{carrier.trackingUrl}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => handleEdit(carrier)} className="text-saffron-600 hover:text-saffron-900 mr-4">Edit</button>
                    <button onClick={() => handleDelete(carrier.id)} className="text-red-600 hover:text-red-900">Delete</button>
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

export default AdminCarriers;
