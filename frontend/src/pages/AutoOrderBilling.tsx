import React, { useState } from 'react';
import { CreditCard, FileText, CheckCircle, AlertCircle, Download, Send, Printer, DollarSign } from 'lucide-react';

interface OrderBill {
  id: string;
  orderId: string;
  customerName: string;
  items: { name: string; qty: number; price: number; subtotal: number }[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentStatus: 'pending' | 'completed' | 'failed';
  paymentMethod: string;
  generatedTime: string;
  dueDate: string;
}

const AutoOrderBilling: React.FC = () => {
  const [bills, setBills] = useState<OrderBill[]>([
    {
      id: 'BILL-001',
      orderId: 'ORD-001',
      customerName: 'Raj Kumar',
      items: [
        { name: 'Butter Chicken', qty: 2, price: 280, subtotal: 560 },
        { name: 'Naan', qty: 2, price: 50, subtotal: 100 },
        { name: 'Rice', qty: 1, price: 80, subtotal: 80 },
      ],
      subtotal: 740,
      tax: 111,
      discount: 50,
      total: 801,
      paymentStatus: 'completed',
      paymentMethod: 'UPI',
      generatedTime: '2026-04-07 11:30',
      dueDate: '2026-04-07',
    },
    {
      id: 'BILL-002',
      orderId: 'ORD-002',
      customerName: 'Priya Singh',
      items: [
        { name: 'Pasta Carbonara', qty: 1, price: 220, subtotal: 220 },
        { name: 'Caesar Salad', qty: 1, price: 150, subtotal: 150 },
        { name: 'Garlic Bread', qty: 1, price: 80, subtotal: 80 },
      ],
      subtotal: 450,
      tax: 68,
      discount: 0,
      total: 518,
      paymentStatus: 'pending',
      paymentMethod: 'Card',
      generatedTime: '2026-04-07 11:45',
      dueDate: '2026-04-07',
    },
    {
      id: 'BILL-003',
      orderId: 'ORD-003',
      customerName: 'Amit Patel',
      items: [
        { name: 'Pad Thai', qty: 2, price: 180, subtotal: 360 },
        { name: 'Spring Rolls', qty: 1, price: 120, subtotal: 120 },
      ],
      subtotal: 480,
      tax: 72,
      discount: 30,
      total: 522,
      paymentStatus: 'completed',
      paymentMethod: 'Wallet',
      generatedTime: '2026-04-07 12:00',
      dueDate: '2026-04-07',
    },
  ]);

  const [selectedBill, setSelectedBill] = useState<OrderBill | null>(bills[0]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'failed'>('all');

  const filteredBills =
    filter === 'all' ? bills : bills.filter((b) => b.paymentStatus === filter);

  const totalRevenue = bills
    .filter((b) => b.paymentStatus === 'completed')
    .reduce((sum, b) => sum + b.total, 0);
  const pendingAmount = bills
    .filter((b) => b.paymentStatus === 'pending')
    .reduce((sum, b) => sum + b.total, 0);

  const handleGenerateBill = (orderId: string) => {
    alert(`📄 Generating bill for ${orderId}...\n✅ Bill generated and ready for download!`);
  };

  const handleSendBill = (billId: string) => {
    alert(`📧 Sending bill ${billId} to customer email...\n✅ Bill sent successfully!`);
  };

  const handleProcessPayment = (billId: string) => {
    setBills(
      bills.map((b) =>
        b.id === billId ? { ...b, paymentStatus: 'completed' as const } : b
      )
    );
    alert(`✅ Payment processed successfully for ${billId}!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-3">
            <CreditCard className="w-10 h-10 text-blue-600" />
            Auto Order Billing System
          </h1>
          <p className="text-slate-600 mt-2">Automated invoice generation, billing, and payment processing</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <p className="text-slate-600 text-sm">Total Revenue</p>
            <p className="text-3xl font-bold text-green-600 mt-2">₹{totalRevenue.toLocaleString('en-IN')}</p>
            <p className="text-xs text-slate-600 mt-2">Completed payments</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
            <p className="text-slate-600 text-sm">Pending Amount</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">₹{pendingAmount.toLocaleString('en-IN')}</p>
            <p className="text-xs text-slate-600 mt-2">Awaiting payment</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <p className="text-slate-600 text-sm">Total Bills</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{bills.length}</p>
            <p className="text-xs text-slate-600 mt-2">Generated today</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <p className="text-slate-600 text-sm">Success Rate</p>
            <p className="text-3xl font-bold text-purple-600 mt-2">
              {Math.round((bills.filter((b) => b.paymentStatus === 'completed').length / bills.length) * 100)}%
            </p>
            <p className="text-xs text-slate-600 mt-2">Payment success</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-2">
          {(['all', 'pending', 'completed', 'failed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {status === 'all' && '📊 All Bills'}
              {status === 'pending' && '⏳ Pending'}
              {status === 'completed' && '✅ Completed'}
              {status === 'failed' && '❌ Failed'}
            </button>
          ))}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bills List */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Bills List
            </h2>
            <div className="space-y-3">
              {filteredBills.map((bill) => (
                <button
                  key={bill.id}
                  onClick={() => setSelectedBill(bill)}
                  className={`w-full p-3 rounded-lg border-2 text-left transition ${
                    selectedBill?.id === bill.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <p className="font-semibold text-slate-900">{bill.id}</p>
                  <p className="text-sm text-slate-600">{bill.customerName}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm font-bold text-slate-900">₹{bill.total}</p>
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        bill.paymentStatus === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : bill.paymentStatus === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {bill.paymentStatus === 'completed' && '✓'}
                      {bill.paymentStatus === 'pending' && '⏳'}
                      {bill.paymentStatus === 'failed' && '✗'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Bill Detail */}
          {selectedBill && (
            <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-8">
              {/* Header */}
              <div className="border-b pb-6 mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">INVOICE</h2>
                    <p className="text-slate-600">{selectedBill.id}</p>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                      selectedBill.paymentStatus === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : selectedBill.paymentStatus === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {selectedBill.paymentStatus === 'completed' && '✓ PAID'}
                    {selectedBill.paymentStatus === 'pending' && '⏳ PENDING'}
                    {selectedBill.paymentStatus === 'failed' && '✗ FAILED'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs text-slate-600 font-semibold">BILL TO</p>
                    <p className="text-lg font-bold text-slate-900 mt-1">{selectedBill.customerName}</p>
                    <p className="text-sm text-slate-600 mt-2">Order: {selectedBill.orderId}</p>
                  </div>
                  <div>
                    <div className="grid grid-cols-2 gap-4 text-sm text-slate-600">
                      <div>
                        <p className="font-semibold">Generated</p>
                        <p>{selectedBill.generatedTime}</p>
                      </div>
                      <div>
                        <p className="font-semibold">Due Date</p>
                        <p>{selectedBill.dueDate}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="mb-6">
                <table className="w-full text-sm">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="text-left px-4 py-2 font-semibold">Item</th>
                      <th className="text-center px-4 py-2 font-semibold">Qty</th>
                      <th className="text-right px-4 py-2 font-semibold">Price</th>
                      <th className="text-right px-4 py-2 font-semibold">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {selectedBill.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 text-slate-900">{item.name}</td>
                        <td className="px-4 py-3 text-center text-slate-600">{item.qty}</td>
                        <td className="px-4 py-3 text-right text-slate-600">₹{item.price}</td>
                        <td className="px-4 py-3 text-right font-semibold text-slate-900">
                          ₹{item.subtotal}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="border-t pt-6 mb-6">
                <div className="space-y-3 max-w-xs ml-auto">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>₹{selectedBill.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Tax (GST 18%)</span>
                    <span>₹{selectedBill.tax}</span>
                  </div>
                  {selectedBill.discount > 0 && (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <span>Discount</span>
                      <span>-₹{selectedBill.discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold text-slate-900 border-t pt-3">
                    <span>Total</span>
                    <span>₹{selectedBill.total}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-2">Payment Method: {selectedBill.paymentMethod}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-6 border-t">
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Download PDF
                </button>
                <button
                  onClick={() => handleSendBill(selectedBill.id)}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Email Bill
                </button>
                <button className="flex-1 bg-slate-600 hover:bg-slate-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2">
                  <Printer className="w-5 h-5" />
                  Print
                </button>
                {selectedBill.paymentStatus === 'pending' && (
                  <button
                    onClick={() => handleProcessPayment(selectedBill.id)}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg font-medium transition"
                  >
                    Process Payment
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Auto-Billing Settings */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
          <h3 className="font-bold text-slate-900 mb-4">⚙️ Auto-Billing Configuration</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="font-semibold text-slate-900">Auto-Generate</p>
              <p className="text-slate-600">Bills generated automatically on order completion</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Auto-Send</p>
              <p className="text-slate-600">Invoices sent to customer email within 5 minutes</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Payment Gateway</p>
              <p className="text-slate-600">UPI, Cards, Wallet, NetBanking integrated</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Tax Calculation</p>
              <p className="text-slate-600">GST 18% applied automatically</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoOrderBilling;
