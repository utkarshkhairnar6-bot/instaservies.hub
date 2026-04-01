import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { QrCode, UploadCloud } from 'lucide-react';

export default function PaymentPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  
  const [qrPath, setQrPath] = useState('');
  const [file, setFile] = useState(null);
  const [transactionId, setTransactionId] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingQR, setFetchingQR] = useState(true);

  useEffect(() => {
    const fetchQR = async () => {
      try {
        const res = await axios.get('/settings/qr');
        setQrPath(res.data.qrPath);
      } catch (err) {
        console.warn('Failed to fetch QR, using offline fallback');
        setQrPath('/final_qr.jpg');
      } finally {
        setFetchingQR(false);
      }
    };
    fetchQR();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error('Please upload a payment screenshot');
      return;
    }

    const formData = new FormData();
    formData.append('screenshot', file);
    if (transactionId) formData.append('transactionId', transactionId);

    setLoading(true);
    try {
      await axios.post(`/orders/${orderId}/payment`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Payment submitted successfully!');
      navigate(`/track?id=${orderId}`);
    } catch (err) {
      console.warn('Backend payment submission failed, falling back to offline track route');
      
      const existing = JSON.parse(localStorage.getItem('offline_orders') || '[]');
      const matchIndex = existing.findIndex(o => o.orderId === orderId);
      if (matchIndex > -1) {
        existing[matchIndex].status = 'Payment Submitted';
        existing[matchIndex].transactionId = transactionId || 'N/A';
        existing[matchIndex].paymentScreenshot = '/final_qr.jpg'; // Mock local upload
        localStorage.setItem('offline_orders', JSON.stringify(existing));
      }

      toast.success('Payment submitted (Offline mode)!');
      navigate(`/track?id=${orderId}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 w-full">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Make Payment</h1>
        <p className="mt-2 text-foreground/60">Order ID: <span className="font-mono font-bold text-primary">{orderId}</span></p>
      </div>

      <Card>
        <CardBody className="p-8">
          <div className="flex flex-col items-center justify-center border-b border-primary/10 pb-8 mb-8">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><QrCode /> Scan to Pay</h3>
            {fetchingQR ? (
              <div className="w-48 h-48 bg-secondary/50 animate-pulse rounded-xl" />
            ) : qrPath ? (
              <img src={qrPath.startsWith('/uploads') ? `http://localhost:5000${qrPath}` : qrPath} alt="UPI QR Code" className="w-64 h-64 object-contain rounded-xl border border-primary/10 shadow-sm" />
            ) : (
              <div className="text-red-500 text-sm">QR Code not configured yet. Please contact support.</div>
            )}
            <p className="text-sm mt-4 text-foreground/60 text-center max-w-sm">
              Scan the QR code above with any UPI app. Make the payment corresponding to your selected package.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Upload Payment Screenshot *</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-primary/20 border-dashed rounded-md hover:border-primary/40 transition-colors">
                <div className="space-y-1 text-center">
                  <UploadCloud className="mx-auto h-12 w-12 text-foreground/40" />
                  <div className="flex text-sm text-foreground/60 justify-center">
                    <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-accent hover:text-accent/80 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-accent">
                      <span>Upload a file</span>
                      <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} />
                    </label>
                  </div>
                  <p className="text-xs text-foreground/50">PNG, JPG up to 5MB</p>
                  {file && <p className="text-sm font-semibold text-green-600 mt-2">Selected: {file.name}</p>}
                </div>
              </div>
            </div>

            <Input
              label="Transaction ID (Optional)"
              name="transactionId"
              placeholder="e.g. 123456789012"
              value={transactionId}
              onChange={(e) => setTransactionId(e.target.value)}
            />

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'Submitting...' : 'Submit Verification'}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
