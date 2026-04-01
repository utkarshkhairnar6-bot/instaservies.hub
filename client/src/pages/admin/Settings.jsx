import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function Settings() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error('Please select an image file');
      return;
    }

    const formData = new FormData();
    formData.append('qrImage', file);

    setLoading(true);
    try {
      await axios.put('/settings/qr', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('QR Code updated successfully');
      setFile(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error updating QR code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-primary">System Settings</h1>
        <p className="mt-2 text-foreground/60">Manage platform-wide configuration.</p>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-bold">Payment Configuration</h2>
        </CardHeader>
        <CardBody className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Upload Active UPI QR Code</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full text-sm border border-primary/20 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? 'Uploading...' : 'Update QR Code'}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
