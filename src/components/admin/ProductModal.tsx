import React from 'react';
import type { Product } from '../../types';
import MediaUploader from './MediaUploader';

interface ProductModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  editingProduct: Product | null;
  formData: any;
  setFormData: (data: any) => void;
  categories: string[];
  newMediaFiles: File[];
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveNewMedia: (index: number) => void;
  onRemoveExistingMedia: (id: number) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({
  show,
  onClose,
  onSubmit,
  editingProduct,
  formData,
  setFormData,
  categories,
  newMediaFiles,
  onFileChange,
  onRemoveNewMedia,
  onRemoveExistingMedia,
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4 text-brown-800">
          {editingProduct ? 'Edit Product' : 'Add New Product'}
        </h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea required value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
              <input type="number" step="0.01" required value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
              <input type="number" required value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} className="input-field" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select required value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="input-field">
              <option value="">Select Category</option>
              {categories.map(category => (
                <option key={category} value={category}>{category?.replace('_', ' ')}</option>
              ))}
            </select>
          </div>
          <MediaUploader
            existingMedia={editingProduct?.media || []}
            newMediaFiles={newMediaFiles}
            onFileChange={onFileChange}
            onRemoveNewMedia={onRemoveNewMedia}
            onRemoveExistingMedia={onRemoveExistingMedia}
          />
          <div className="flex space-x-3 pt-4">
            <button type="submit" className="flex-1 btn-primary">
              {editingProduct ? 'Update' : 'Add'} Product
            </button>
            <button type="button" onClick={onClose} className="flex-1 btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
