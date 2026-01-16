import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import DiscountModal from '../components/admin/DiscountModal';

interface Discount {
  id: number;
  name: string;
  type: 'PERCENTAGE' | 'FLAT';
  value: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  categoryId?: number;
  minCartValue?: number;
}

const AdminDiscounts: React.FC = () => {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState<Discount | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'PERCENTAGE',
    value: 0,
    startDate: '',
    endDate: '',
    isActive: true,
    categoryId: '',
    minCartValue: '',
  });

  useEffect(() => {
    fetchDiscounts();
  }, []);

  const fetchDiscounts = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const response = await axios.get(`${API_BASE_URL}/api/discounts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDiscounts(response.data.data);
    } catch (error) {
      console.error('Error fetching discounts:', error);
    } finally {
      setLoading(false);
    }
  };

    const resetForm = () => {
    setFormData({
      name: '',
      type: 'PERCENTAGE',
      value: 0,
      startDate: '',
      endDate: '',
      isActive: true,
      categoryId: '',
      minCartValue: '',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = sessionStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      const dataToSubmit = {
        ...formData,
        value: parseFloat(formData.value as any),
        minCartValue: formData.minCartValue ? parseFloat(formData.minCartValue as any) : null,
        categoryId: formData.categoryId ? parseInt(formData.categoryId as any) : null,
      };

      if (editingDiscount) {
        await axios.put(`${API_BASE_URL}/api/discounts/${editingDiscount.id}`, dataToSubmit, config);
      } else {
        await axios.post(`${API_BASE_URL}/api/discounts`, dataToSubmit, config);
      }

      fetchDiscounts();
      setShowModal(false);
      setEditingDiscount(null);
      resetForm();
    } catch (error) {
      console.error('Error saving discount:', error);
    }
  };

  const handleEdit = (discount: Discount) => {
    setEditingDiscount(discount);
    setFormData({
      name: discount.name,
      type: discount.type,
      value: discount.value,
      startDate: new Date(discount.startDate).toISOString().split('T')[0],
      endDate: new Date(discount.endDate).toISOString().split('T')[0],
      isActive: discount.isActive,
      categoryId: discount.categoryId?.toString() || '',
      minCartValue: discount.minCartValue?.toString() || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this discount?')) {
      try {
        const token = sessionStorage.getItem('token');
        await axios.delete(`${API_BASE_URL}/api/discounts/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        fetchDiscounts();
      } catch (error) {
        console.error('Error deleting discount:', error);
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-brown-800">Discount Management</h1>
        <button onClick={() => { setEditingDiscount(null); resetForm(); setShowModal(true); }} className="btn-primary">
          Add New Discount
        </button>
      </div>
      <DiscountModal 
        show={showModal} 
        onClose={() => { setShowModal(false); setEditingDiscount(null); resetForm(); }} 
        onSubmit={handleSubmit} 
        editingDiscount={editingDiscount} 
        formData={formData} 
        setFormData={setFormData} 
      />
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-brown-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Value</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Dates</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {discounts.map((discount) => (
                <tr key={discount.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{discount.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{discount.type}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{discount.type === 'PERCENTAGE' ? `${discount.value}%` : `₹${discount.value}`}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(discount.startDate).toLocaleDateString()} - {new Date(discount.endDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${discount.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {discount.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => handleEdit(discount)} className="text-saffron-600 hover:text-saffron-900 mr-4">Edit</button>
                    <button onClick={() => handleDelete(discount.id)} className="text-red-600 hover:text-red-900">Delete</button>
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

export default AdminDiscounts;
