import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import CategoryModal from '../components/admin/CategoryModal';

interface Category {
  id: number;
  name: string;
  description?: string;
  parentId?: number | null;
  children?: Category[];
}

const AdminCategories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '', parentId: '' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const response = await axios.get(`${API_BASE_URL}/api/categories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(response.data.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', parentId: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = sessionStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const dataToSend = {
        ...formData,
        parentId: formData.parentId ? parseInt(formData.parentId) : null,
      };

      if (editingCategory) {
        await axios.put(`${API_BASE_URL}/api/categories/${editingCategory.id}`, dataToSend, config);
      } else {
        await axios.post(`${API_BASE_URL}/api/categories`, dataToSend, config);
      }

      fetchCategories();
      setShowModal(false);
      setEditingCategory(null);
      resetForm();
    } catch (error) {
      console.error('Error saving category:', error);
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData({ name: category.name, description: category.description || '', parentId: category.parentId?.toString() || '' });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        const token = sessionStorage.getItem('token');
        await axios.delete(`${API_BASE_URL}/api/categories/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        fetchCategories();
      } catch (error) {
        console.error('Error deleting category:', error);
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-brown-800">Category Management</h1>
        <button onClick={() => { setEditingCategory(null); resetForm(); setShowModal(true); }} className="btn-primary">
          Add New Category
        </button>
      </div>
      <CategoryModal 
        show={showModal} 
        onClose={() => { setShowModal(false); setEditingCategory(null); resetForm(); }} 
        onSubmit={handleSubmit} 
        editingCategory={editingCategory}
        formData={formData}
        setFormData={setFormData}
        categories={categories}
      />
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-brown-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-brown-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {categories.map((category) => (
                <CategoryRow
                  key={category.id}
                  category={category}
                  level={0}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const CategoryRow: React.FC<{ 
  category: Category;
  level: number;
  onEdit: (category: Category) => void;
  onDelete: (id: number) => void;
}> = ({ category, level, onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = category.children && category.children.length > 0;

  return (
    <>
      <tr className="hover:bg-gray-50">
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          <div style={{ paddingLeft: `${level * 20}px` }} className="flex items-center">
            {hasChildren && (
              <button onClick={() => setIsOpen(!isOpen)} className="mr-2 text-gray-500">
                {isOpen ? '▼' : '►'}
              </button>
            )}
            {category.name}
          </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{category.description}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
          <button onClick={() => onEdit(category)} className="text-saffron-600 hover:text-saffron-900 mr-4">Edit</button>
          <button onClick={() => onDelete(category.id)} className="text-red-600 hover:text-red-900">Delete</button>
        </td>
      </tr>
      {isOpen && hasChildren && category.children!.map(child => (
        <CategoryRow
          key={child.id}
          category={child}
          level={level + 1}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </>
  );
};

export default AdminCategories;
