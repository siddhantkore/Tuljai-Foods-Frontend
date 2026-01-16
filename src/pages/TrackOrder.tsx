import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';

interface Tracking {
  id: number;
  status: string;
  location: string;
  timestamp: string;
}

interface Shipment {
  id: number;
  trackingNumber: string;
  status: string;
  Trackings: Tracking[];
}

const TrackOrder: React.FC = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setShipment(null);

    try {
      const response = await axios.get(`${API_BASE_URL}/api/shipments/${trackingNumber}/track`);
      setShipment(response.data.data);
    } catch (err) {
      setError('Tracking number not found. Please check the number and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-center mb-8 text-brown-800">Track Your Order</h1>
      <form onSubmit={handleTrackOrder} className="flex gap-3 mb-8">
        <input
          type="text"
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
          placeholder="Enter your tracking number"
          className="input-field flex-1"
          required
        />
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Tracking...' : 'Track'}
        </button>
      </form>

      {error && <p className="text-red-600 text-center">{error}</p>}

      {shipment && (
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Shipment Details</h2>
          <p><strong>Tracking Number:</strong> {shipment.trackingNumber}</p>
          <p className="mb-6"><strong>Status:</strong> {shipment.status}</p>

          <h3 className="text-lg font-semibold mb-4">Tracking History</h3>
          <div className="space-y-4">
            {shipment.Trackings.map(t => (
              <div key={t.id} className="border-l-2 border-primary-600 pl-4">
                <p className="font-semibold">{t.status}</p>
                <p className="text-sm text-neutral-600">{t.location}</p>
                <p className="text-xs text-neutral-400">{new Date(t.timestamp).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackOrder;
