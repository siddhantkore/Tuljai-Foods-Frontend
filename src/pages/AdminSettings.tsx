import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import type { Setting } from '../types';

const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const token = sessionStorage.getItem('token');
      const response = await axios.get(`${API_BASE_URL}/api/settings`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSettings(response.data.data);
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (key: string, value: string) => {
    setSettings(currentSettings =>
      currentSettings.map(s => (s.key === key ? { ...s, value } : s))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = sessionStorage.getItem('token');
      const settingsToUpdate = settings.map(({ key, value }) => ({ key, value }));
      await axios.put(`${API_BASE_URL}/api/settings`, settingsToUpdate, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Settings updated successfully!');
    } catch (error) {
      console.error('Error updating settings:', error);
      alert('Failed to update settings.');
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-brown-800">Application Settings</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
        {settings.map(setting => (
          <div key={setting.id}>
            <label className="block text-sm font-medium text-gray-700 capitalize">{setting.key.replace(/_/g, ' ')}</label>
            <input
              type="text"
              value={setting.value}
              onChange={e => handleInputChange(setting.key, e.target.value)}
              className="input-field mt-1"
            />
          </div>
        ))}
        <div>
          <button type="submit" className="btn-primary">Save Settings</button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
