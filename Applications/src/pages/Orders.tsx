import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useOrderStore } from '../store/orderStore';
import { Package, Calendar, Download, ChevronRight, ShoppingBag } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Order } from '../types';

export function Orders() {
  const navigate = useNavigate();
  const user = useAuthStore(state => state.user);
  const getUserOrders = useOrderStore(state => state.getUserOrders);

  if (!user) {
    navigate('/login');
    return null;
  }

  const orders = getUserOrders(user.id);

  const generatePDF = (order: Order) => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(0, 128, 128);
    doc.text('West Coast Tours', 20, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text('Order Invoice', 20, 30);
    
    // Order Info
    doc.setFontSize(10);
    doc.setTextColor(50);
    doc.text(`Order ID: ${order.id}`, 20, 45);
    doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 20, 52);
    doc.text(`Status: ${order.status.toUpperCase()}`, 20, 59);
    doc.text(`Payment Method: ${order.paymentMethod}`, 20, 66);
    
    // Customer Info
    doc.text('Bill To:', 120, 45);
    doc.text(`${user.firstName} ${user.lastName}`, 120, 52);
    doc.text(user.email, 120, 59);
    doc.text(user.phone, 120, 66);
    
    // Items Table
    const tableData = order.items.map(item => [
      item.package.name,
      new Date(item.date).toLocaleDateString(),
      item.quantity.toString(),
      `$${item.package.price}`,
      `$${item.package.price * item.quantity}`
    ]);
    
    autoTable(doc, {
      startY: 80,
      head: [['Package', 'Date', 'Qty', 'Price', 'Total']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [0, 128, 128] }
    });
    
    // Total
    const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY;
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Total: $${order.total}`, 150, finalY + 15);
    
    // Footer
    doc.setFontSize(8);
    doc.setTextColor(100);
    doc.text('Thank you for booking with West Coast Tours!', 20, 280);
    doc.text('Contact: info@westcoasttours.mu | +230 5700 1234', 20, 285);
    
    doc.save(`WCT-Order-${order.id}.pdf`);
  };

  const generateAllPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.setTextColor(0, 128, 128);
    doc.text('West Coast Tours', 20, 20);
    
    doc.setFontSize(14);
    doc.setTextColor(50);
    doc.text('Purchase History - Last 3 Months', 20, 30);
    
    doc.setFontSize(10);
    doc.text(`Customer: ${user.firstName} ${user.lastName}`, 20, 40);
    doc.text(`Email: ${user.email}`, 20, 47);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 54);
    
    // Orders Table
    const tableData = orders.flatMap(order => 
      order.items.map((item, idx) => [
        idx === 0 ? order.id.slice(-8) : '',
        item.package.name,
        new Date(item.date).toLocaleDateString(),
        item.quantity.toString(),
        `$${item.package.price * item.quantity}`,
        idx === 0 ? order.status : '',
        idx === 0 ? new Date(order.createdAt).toLocaleDateString() : ''
      ])
    );
    
    autoTable(doc, {
      startY: 65,
      head: [['Order', 'Package', 'Date', 'Qty', 'Amount', 'Status', 'Ordered']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [0, 128, 128] },
      styles: { fontSize: 8 }
    });
    
    // Total
    const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
    const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY;
    doc.setFontSize(12);
    doc.text(`Total Spent: $${totalSpent}`, 140, finalY + 15);
    
    // Footer
    doc.setFontSize(8);
    doc.setTextColor(100);
    doc.text('Thank you for being a valued customer of West Coast Tours!', 20, 280);
    
    doc.save(`WCT-PurchaseHistory-${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-teal-600 py-12">
        <div className="container mx-auto px-4 text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">My Orders</h1>
          <p className="text-cyan-100">View and manage your booking history</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {orders.length > 0 ? (
          <>
            {/* Download All Button */}
            <div className="flex justify-end mb-6">
              <button
                onClick={generateAllPDF}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition"
              >
                <Download className="w-5 h-5" />
                Download All (PDF)
              </button>
            </div>

            {/* Orders List */}
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  {/* Order Header */}
                  <div className="p-4 md:p-6 border-b bg-gray-50">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-4 md:gap-8">
                        <div>
                          <p className="text-xs text-gray-500">Order ID</p>
                          <p className="font-semibold text-gray-800">{order.id.slice(-8).toUpperCase()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Order Date</p>
                          <p className="font-semibold text-gray-800">
                            {new Date(order.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Total</p>
                          <p className="font-bold text-cyan-600 text-lg">${order.total}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${statusColors[order.status]}`}>
                          {order.status}
                        </span>
                      </div>
                      <button
                        onClick={() => generatePDF(order)}
                        className="flex items-center gap-2 px-4 py-2 border border-cyan-500 text-cyan-600 rounded-lg hover:bg-cyan-50 transition"
                      >
                        <Download className="w-4 h-4" />
                        Invoice
                      </button>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="p-4 md:p-6">
                    <div className="space-y-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex gap-4">
                          <img
                            src={item.package.image}
                            alt={item.package.name}
                            className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-800">{item.package.name}</h3>
                            <p className="text-gray-500 text-sm">{item.package.location}</p>
                            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm">
                              <span className="flex items-center gap-1 text-gray-600">
                                <Calendar className="w-4 h-4" />
                                {new Date(item.date).toLocaleDateString()}
                              </span>
                              <span className="flex items-center gap-1 text-gray-600">
                                <Package className="w-4 h-4" />
                                Qty: {item.quantity}
                              </span>
                              <span className="text-cyan-600 font-semibold">
                                ${item.package.price * item.quantity}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Footer */}
                  <div className="p-4 md:p-6 border-t bg-gray-50">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Payment: {order.paymentMethod}</span>
                      <button className="flex items-center gap-1 text-cyan-600 hover:text-cyan-700 font-medium">
                        View Details <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No orders yet</h2>
            <p className="text-gray-600 mb-6">Start exploring our packages and book your first adventure!</p>
            <button
              onClick={() => navigate('/packages')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-teal-600 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-teal-700 transition"
            >
              Browse Packages
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
