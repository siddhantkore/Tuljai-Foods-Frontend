import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../../config';

interface Category {
  id: number;
  name: string;
}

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

interface DiscountModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  editingDiscount: Discount | null;
  formData: any;
  setFormData: (data: any) => void;
}

const DiscountModal: React.FC<DiscountModalProps> = ({ show, onClose, onSubmit, editingDiscount, formData, setFormData }) => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    if (show) {
      axios.get(`${API_BASE_URL}/api/categories`)
        .then(res => setCategories(res.data.data))
        .catch(err => console.error('Error fetching categories:', err));
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4 text-brown-800">
          {editingDiscount ? 'Edit Discount' : 'Add New Discount'}
        </h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <input type="text" placeholder="Name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" />
          <div className="grid grid-cols-2 gap-4">
            <select required value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="input-field">
              <option value="">Select Type</option>
              <option value="PERCENTAGE">Percentage</option>
              <option value="FLAT">Flat Amount</option>
            </select>
            <input type="number" placeholder="Value" required value={formData.value} onChange={(e) => setFormData({ ...formData, value: e.target.value })} className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input type="number" placeholder="Min Cart Value (Optional)" value={formData.minCartValue} onChange={(e) => setFormData({ ...formData, minCartValue: e.target.value })} className="input-field" />
            <select value={formData.categoryId} onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })} className="input-field">
              <option value="">All Categories</option>
              {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input type="date" placeholder="Start Date" required value={formData.startDate} onChange={(e) => setFormData({ ...formData, startDate: e.target.value })} className="input-field" />
            <input type="date" placeholder="End Date" required value={formData.endDate} onChange={(e) => setFormData({ ...formData, endDate: e.target.value })} className="input-field" />
          </div>
          <div className="flex items-center">
            <input type="checkbox" checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} className="h-4 w-4 text-saffron-600 focus:ring-saffron-500 border-gray-300 rounded" />
            <label className="ml-2 block text-sm text-gray-900">Active</label>
          </div>
          <div className="flex space-x-3 pt-4">
            <button type="submit" className="flex-1 btn-primary">
              {editingDiscount ? 'Update' : 'Add'} Discount
            </button>
            <button type="button" onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DiscountModal;
