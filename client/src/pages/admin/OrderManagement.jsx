import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardBody } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { toast } from 'react-hot-toast';
import { ExternalLink } from 'lucide-react';

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  
  // Status editing states
  const [statusInput, setStatusInput] = useState('');
  const [notesInput, setNotesInput] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/orders');
      setOrders(res.data);
    } catch (err) {
      console.warn('Failed to fetch orders, falling back to offline storage');
      const offlineOrders = JSON.parse(localStorage.getItem('offline_orders') || '[]');
      setOrders(offlineOrders);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const openModal = (order) => {
    setSelectedOrder(order);
    setStatusInput(order.status);
    setNotesInput(order.adminNotes || '');
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`/orders/${selectedOrder._id}/status`, {
        status: statusInput,
        adminNotes: notesInput
      });
      toast.success('Order updated successfully');
      setOrders(orders.map(o => o._id === selectedOrder._id ? { ...o, status: statusInput, adminNotes: notesInput } : o));
      setSelectedOrder(null);
    } catch (err) {
      console.warn('Failed to update via backend, updating offline storage instead');
      const offlineOrders = JSON.parse(localStorage.getItem('offline_orders') || '[]');
      const updatedOffline = offlineOrders.map(o => o.orderId === selectedOrder.orderId ? { ...o, status: statusInput, adminNotes: notesInput } : o);
      localStorage.setItem('offline_orders', JSON.stringify(updatedOffline));
      
      toast.success('Order updated (Offline)');
      setOrders(updatedOffline);
      setSelectedOrder(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex gap-8">
      <div className="flex-grow">
        <div className="mb-6 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">Order Management</h1>
            <p className="mt-2 text-foreground/60">View and update user requests.</p>
          </div>
          <Button onClick={fetchOrders} variant="outline">Refresh</Button>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-foreground/60 uppercase bg-secondary/50 border-b border-primary/5">
                <tr>
                  <th className="px-6 py-4 rounded-tl-xl">Order ID</th>
                  <th className="px-6 py-4">User & Service</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4 rounded-tr-xl text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr><td colSpan="5" className="px-6 py-8 text-center text-foreground/50">No orders found.</td></tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order._id} className="border-b border-primary/5 hover:bg-secondary/20 transition-colors">
                      <td className="px-6 py-4 font-mono font-bold">{order.orderId}</td>
                      <td className="px-6 py-4">
                        <div className="font-medium">@{order.username}</div>
                        <div className="text-xs text-foreground/60 mt-0.5">{order.package} {order.serviceType}</div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge status={order.status} />
                      </td>
                      <td className="px-6 py-4 text-foreground/60">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button size="sm" onClick={() => openModal(order)}>Manage</Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {selectedOrder && (
        <div className="w-96 flex-shrink-0">
          <Card className="sticky top-24">
            <CardBody className="p-6">
              <div className="flex justify-between items-center mb-6 border-b border-primary/10 pb-4">
                <h3 className="font-bold text-lg">Edit {selectedOrder.orderId}</h3>
                <button onClick={() => setSelectedOrder(null)} className="text-foreground/50 hover:text-primary">✕</button>
              </div>
              
              <div className="space-y-4 mb-8 text-sm">
                <div><span className="text-foreground/50">Username:</span> <span className="font-medium">@{selectedOrder.username}</span></div>
                <div><span className="text-foreground/50">Service:</span> <span className="font-medium">{selectedOrder.package} {selectedOrder.serviceType}</span></div>
                {selectedOrder.contentLink && (
                  <div><span className="text-foreground/50">Link:</span> <a href={selectedOrder.contentLink} target="_blank" rel="noreferrer" className="text-accent hover:underline flex items-center gap-1">Open <ExternalLink size={12}/></a></div>
                )}
                {selectedOrder.notes && (
                  <div><span className="text-foreground/50 block mb-1">User Notes:</span> <div className="p-3 bg-secondary/50 rounded-lg text-foreground/80">{selectedOrder.notes}</div></div>
                )}
                
                <div className="pt-4 border-t border-primary/10">
                  <span className="text-foreground/50 block mb-2">Payment Verification</span>
                  {selectedOrder.transactionId && <div className="mb-2"><span className="text-foreground/50">Tran. ID:</span> <span className="font-mono">{selectedOrder.transactionId}</span></div>}
                  {selectedOrder.paymentScreenshot ? (
                    <a href={selectedOrder.paymentScreenshot.startsWith('/') ? selectedOrder.paymentScreenshot : `http://localhost:5000${selectedOrder.paymentScreenshot}`} target="_blank" rel="noreferrer" className="block w-full text-center p-2 border border-primary/20 rounded hover:bg-secondary">
                      View Screenshot <ExternalLink size={14} className="inline ml-1" />
                    </a>
                  ) : (
                    <span className="text-red-500 italic">No screenshot uploaded.</span>
                  )}
                </div>
              </div>

              <div className="space-y-4 border-t border-primary/10 pt-6">
                <Select
                  label="Update Status"
                  value={statusInput}
                  onChange={(e) => setStatusInput(e.target.value)}
                  options={[
                    { value: 'Pending', label: 'Pending' },
                    { value: 'Payment Submitted', label: 'Payment Submitted' },
                    { value: 'Approved', label: 'Approved' },
                    { value: 'In Progress', label: 'In Progress' },
                    { value: 'Completed', label: 'Completed' },
                    { value: 'Rejected', label: 'Rejected' },
                  ]}
                />
                
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Admin Notes (Private)</label>
                  <textarea
                    className="flex w-full rounded-md border border-primary/20 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary h-20 resize-none"
                    value={notesInput}
                    onChange={(e) => setNotesInput(e.target.value)}
                  />
                </div>

                <Button onClick={handleUpdate} className="w-full">Save Changes</Button>
              </div>
            </CardBody>
          </Card>
        </div>
      )}
    </div>
  );
}
