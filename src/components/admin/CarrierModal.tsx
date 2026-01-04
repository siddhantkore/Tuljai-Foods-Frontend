import React from 'react';

interface Carrier {
  id: number;
  name: string;
  contactEmail: string;
  contactPhone: string;
  trackingUrl: string;
}

interface CarrierModalProps {
  show: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  editingCarrier: Carrier | null;
  formData: any;
  setFormData: (data: any) => void;
}

const CarrierModal: React.FC<CarrierModalProps> = ({ show, onClose, onSubmit, editingCarrier, formData, setFormData }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 text-brown-800">
          {editingCarrier ? 'Edit Carrier' : 'Add New Carrier'}
        </h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
            <input type="email" required value={formData.contactEmail} onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
            <input type="tel" required value={formData.contactPhone} onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tracking URL</label>
            <input type="url" required value={formData.trackingUrl} onChange={(e) => setFormData({ ...formData, trackingUrl: e.target.value })} className="input-field" />
          </div>
          <div className="flex space-x-3 pt-4">
            <button type="submit" className="flex-1 btn-primary">
              {editingCarrier ? 'Update' : 'Add'} Carrier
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

export default CarrierModal;
