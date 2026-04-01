import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Package, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pendingVerifications: 0,
    inProgress: 0,
    completed: 0
  });
  
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('/orders');
        const orders = res.data;
        
        setStats({
          total: orders.length,
          pendingVerifications: orders.filter(o => o.status === 'Payment Submitted').length,
          inProgress: orders.filter(o => o.status === 'In Progress').length,
          completed: orders.filter(o => o.status === 'Completed').length,
        });
      } catch (err) {
        console.error('Failed to fetch dashboard data');
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Dashboard Overview</h1>
        <p className="mt-2 text-foreground/60">Quick summary of platform activity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardBody className="p-6 flex items-center">
            <div className="p-4 bg-blue-100 text-blue-600 rounded-xl mr-4"><Package size={24} /></div>
            <div>
              <p className="text-sm font-medium text-foreground/60">Total Orders</p>
              <p className="text-3xl font-bold text-primary">{stats.total}</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="p-6 flex items-center">
            <div className="p-4 bg-yellow-100 text-yellow-600 rounded-xl mr-4"><AlertCircle size={24} /></div>
            <div>
              <p className="text-sm font-medium text-foreground/60">Needs Verification</p>
              <p className="text-3xl font-bold text-primary">{stats.pendingVerifications}</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="p-6 flex items-center">
            <div className="p-4 bg-purple-100 text-purple-600 rounded-xl mr-4"><Clock size={24} /></div>
            <div>
              <p className="text-sm font-medium text-foreground/60">In Progress</p>
              <p className="text-3xl font-bold text-primary">{stats.inProgress}</p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="p-6 flex items-center">
            <div className="p-4 bg-green-100 text-green-600 rounded-xl mr-4"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm font-medium text-foreground/60">Completed</p>
              <p className="text-3xl font-bold text-primary">{stats.completed}</p>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
