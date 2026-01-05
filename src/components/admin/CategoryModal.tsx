import React from 'react';

interface Category {
  id: number;
  name: string;
  description?: string;
  parentId?: number | null;
  children?: Category[];
}

interface CategoryModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  editingCategory: Category | null;
  formData: any;
  setFormData: (data: any) => void;
  categories: Category[];
}

const CategoryModal: React.FC<CategoryModalProps> = ({ show, onClose, onSubmit, editingCategory, formData, setFormData, categories }) => {
  if (!show) return null;

  const getFlattenedCategories = (categories: Category[], level = 0) => {
    let flat: { id: number; name: string; level: number }[] = [];
    for (const category of categories) {
      flat.push({ id: category.id, name: category.name, level });
      if (category.children) {
        flat = flat.concat(getFlattenedCategories(category.children, level + 1));
      }
    }
    return flat;
  };

  const flattenedCategories = getFlattenedCategories(categories);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-brown-800">
          {editingCategory ? 'Edit Category' : 'Add New Category'}
        </h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows={3} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Parent Category</label>
            <select value={formData.parentId} onChange={(e) => setFormData({ ...formData, parentId: e.target.value })} className="input-field">
              <option value="">None</option>
              {flattenedCategories.map(cat => (
                <option key={cat.id} value={cat.id} disabled={editingCategory?.id === cat.id}>
                  {`${'--'.repeat(cat.level)} ${cat.name}`}
                </option>
              ))}
            </select>
          </div>
          <div className="flex space-x-3 pt-4">
            <button type="submit" className="flex-1 btn-primary">
              {editingCategory ? 'Update' : 'Add'} Category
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

export default CategoryModal;
