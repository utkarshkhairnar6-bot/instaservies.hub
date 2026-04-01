import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardBody } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Search } from 'lucide-react';

export default function TrackOrder() {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id') || '';

  const [orderId, setOrderId] = useState(initialId);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchStatus = async (idToFetch) => {
    if (!idToFetch) return;
    setLoading(true);
    try {
      const res = await axios.get(`/orders/track/${idToFetch}`);
      setOrder(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order not found');
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialId) {
      fetchStatus(initialId);
    }
  }, [initialId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchStatus(orderId);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12 w-full">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Track Order</h1>
        <p className="mt-2 text-foreground/60">Enter your order ID to see the current status.</p>
      </div>

      <Card className="mb-8">
        <CardBody className="p-6">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <Input
              className="flex-grow"
              placeholder="e.g. IST-1234"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              required
            />
            <Button type="submit" disabled={loading}>
              <Search size={18} className="mr-2"/> Track
            </Button>
          </form>
        </CardBody>
      </Card>

      {order && (
        <Card>
          <CardBody className="p-8 space-y-6">
            <div className="flex justify-between items-center border-b border-primary/10 pb-4">
              <h3 className="text-lg font-bold text-primary">Order {order.orderId}</h3>
              <Badge status={order.status} />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-foreground/50 mb-1">Username</p>
                <p className="font-medium">@{order.username}</p>
              </div>
              <div>
                <p className="text-foreground/50 mb-1">Service & Package</p>
                <p className="font-medium">{order.package} {order.serviceType}</p>
              </div>
              <div className="col-span-2">
                <p className="text-foreground/50 mb-1">Submitted On</p>
                <p className="font-medium">{new Date(order.createdAt).toLocaleString()}</p>
              </div>
            </div>

            <div className="bg-secondary/30 p-4 rounded-lg mt-6">
              <p className="text-sm font-medium text-primary">Current Status: {order.status}</p>
              <p className="text-xs text-foreground/60 mt-1">
                {order.status === 'Pending' && "Waiting for you to submit payment screenshot."}
                {order.status === 'Payment Submitted' && "We are verifying your payment."}
                {order.status === 'Approved' && "Payment verified! Your order is queued."}
                {order.status === 'In Progress' && "We are currently delivering your package."}
                {order.status === 'Completed' && "Delivery complete! Thank you for trusting us."}
                {order.status === 'Rejected' && "There was an issue with your order or payment."}
              </p>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
