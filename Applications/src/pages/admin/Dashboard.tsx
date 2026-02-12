import { usePackageStore } from '../../store/packageStore';
import { useAuthStore } from '../../store/authStore';
import { useOrderStore } from '../../store/orderStore';
import { useQueryStore } from '../../store/queryStore';
import { 
  Package, 
  Users, 
  ShoppingCart, 
  MessageSquare,
  TrendingUp,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function Dashboard() {
  const packages = usePackageStore(state => state.packages);
  const users = useAuthStore(state => state.users);
  const orders = useOrderStore(state => state.getAllOrders());
  const queries = useQueryStore(state => state.getAllQueries());

  const customers = users.filter(u => u.role === 'customer');
  const activeCustomers = customers.filter(u => u.isActive);
  const openQueries = queries.filter(q => q.status === 'open');
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const recentOrders = orders.slice(0, 5);

  const stats = [
    { label: 'Total Packages', value: packages.length, icon: Package, color: 'bg-blue-500', link: '/admin/packages' },
    { label: 'Total Customers', value: customers.length, icon: Users, color: 'bg-green-500', link: '/admin/users' },
    { label: 'Total Orders', value: orders.length, icon: ShoppingCart, color: 'bg-purple-500', link: '/admin/orders' },
    { label: 'Open Queries', value: openQueries.length, icon: MessageSquare, color: 'bg-orange-500', link: '/admin/queries' },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500">Welcome back, Administrator</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Link
            key={index}
            to={stat.link}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
            <p className="text-gray-500">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Revenue Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-cyan-500 to-teal-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-8 h-8" />
            <span className="text-lg font-medium">Total Revenue</span>
          </div>
          <p className="text-4xl font-bold mb-2">${totalRevenue.toLocaleString()}</p>
          <p className="text-cyan-100">From {orders.length} orders</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-6 h-6 text-gray-500" />
            <span className="font-medium text-gray-800">Customer Status</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Active Customers</span>
              <span className="font-bold text-green-600">{activeCustomers.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Inactive Customers</span>
              <span className="font-bold text-red-600">{customers.length - activeCustomers.length}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${(activeCustomers.length / customers.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertCircle className="w-6 h-6 text-orange-500" />
            <span className="font-medium text-gray-800">Pending Actions</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Open Queries</span>
              <span className="font-bold text-orange-600">{openQueries.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Pending Orders</span>
              <span className="font-bold text-blue-600">
                {orders.filter(o => o.status === 'pending').length}
              </span>
            </div>
            <Link 
              to="/admin/queries"
              className="block text-center py-2 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition text-sm font-medium"
            >
              View Queries
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800">Recent Orders</h2>
            <Link to="/admin/orders" className="text-cyan-600 hover:text-cyan-700 font-medium text-sm">
              View All →
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {recentOrders.map((order) => {
                const customer = users.find(u => u.id === order.userId);
                return (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {order.id.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">
                      ${order.total}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${
                        order.status === 'completed' ? 'bg-green-100 text-green-700' :
                        order.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
