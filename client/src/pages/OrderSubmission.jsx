import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Button } from '../components/ui/Button';
import axios from 'axios';
import { toast } from 'react-hot-toast';

export default function OrderSubmission() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [formData, setFormData] = useState({
    username: '',
    serviceType: searchParams.get('service') || '',
    package: searchParams.get('pkg') || '',
    contentLink: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.serviceType || !formData.package) {
      toast.error('Please fill in all required fields');
      return;
    }

    // In a full app, we might redirect to a review page first.
    // For this flow, we'll confirm via a simple toast and generate the order immediately to head to payment.
    setLoading(true);
    try {
      const res = await axios.post('/orders', formData);
      toast.success('Order created successfully!');
      navigate(`/payment/${res.data.orderId}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error creating order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 w-full">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Place Your Order</h1>
        <p className="mt-2 text-foreground/60">Fill out the details below to boost your account.</p>
      </div>

      <Card>
        <CardBody className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Instagram Username *"
              name="username"
              placeholder="@username"
              value={formData.username}
              onChange={handleChange}
              required
            />

            <Select
              label="Service Type *"
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              required
              options={[
                { value: 'Followers', label: 'Followers' },
                { value: 'Reel Views', label: 'Reel Views' },
                { value: 'Likes', label: 'Likes' },
                { value: 'Story Views', label: 'Story Views' }
              ]}
            />

            <Input
              label="Package Details *"
              name="package"
              placeholder="e.g. 1k, 5k, etc."
              value={formData.package}
              onChange={handleChange}
              required
            />

            <Input
              label="Content Link (Optional)"
              name="contentLink"
              placeholder="Required only for Likes or Reel Views"
              value={formData.contentLink}
              onChange={handleChange}
              type="url"
            />

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Additional Notes (Optional)</label>
              <textarea
                name="notes"
                className="flex w-full rounded-md border border-primary/20 bg-transparent px-3 py-2 text-sm placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
                placeholder="Any special instructions?"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>

            <div className="pt-4 border-t border-primary/10 flex justify-between items-center">
              <p className="text-sm text-foreground/60">
                You will review the order on the next page before paying.
              </p>
              <Button type="submit" disabled={loading} className="min-w-[120px]">
                {loading ? 'Processing...' : 'Continue to Payment'}
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
