import { X, Download, Printer, Mail } from 'lucide-react';
import { useRef } from 'react';

const Invoice = ({ invoiceData, onClose }) => {
  const invoiceRef = useRef(null);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const printWindow = window.open('', '_blank');
    const content = invoiceRef.current.innerHTML;
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice ${invoiceData.invoiceNumber}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 20px;
              max-width: 800px;
              margin: 0 auto;
            }
            .header {
              border-bottom: 2px solid #131921;
              padding-bottom: 20px;
              margin-bottom: 20px;
            }
            .invoice-info {
              display: flex;
              justify-content: space-between;
              margin-bottom: 20px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 20px;
            }
            th, td {
              padding: 12px;
              text-align: left;
              border-bottom: 1px solid #ddd;
            }
            th {
              background-color: #131921;
              color: white;
            }
            .total-section {
              margin-top: 20px;
              text-align: right;
            }
            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
              text-align: center;
              color: #666;
            }
          </style>
        </head>
        <body>
          ${content}
        </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
        {/* Invoice Modal */}
        <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-[#131921] text-white p-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Invoice #{invoiceData.invoiceNumber}</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownload}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                title="Download Invoice"
              >
                <Download className="w-5 h-5" />
              </button>
              <button
                onClick={handlePrint}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                title="Print Invoice"
              >
                <Printer className="w-5 h-5" />
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Invoice Content */}
          <div className="flex-1 overflow-y-auto p-8" ref={invoiceRef}>
            {/* Company Header */}
            <div className="border-b-2 border-[#131921] pb-6 mb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-[#131921] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">D</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Digimart</h1>
                  <p className="text-gray-600">Digital Marketplace</p>
                </div>
              </div>
            </div>

            {/* Invoice Info */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Bill To:</h3>
                <p className="text-gray-600">Customer Name</p>
                <p className="text-gray-600">customer@email.com</p>
                <p className="text-gray-600">123 Main Street</p>
                <p className="text-gray-600">City, State 12345</p>
              </div>
              <div className="text-right">
                <div className="mb-4">
                  <p className="text-sm text-gray-600">Invoice Number</p>
                  <p className="font-semibold text-gray-900">{invoiceData.invoiceNumber}</p>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-600">Invoice Date</p>
                  <p className="font-semibold text-gray-900">{formatDate(invoiceData.date)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Payment Status</p>
                  <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Paid
                  </span>
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="mb-6">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#131921] text-white">
                    <th className="text-left py-3 px-4">Item</th>
                    <th className="text-center py-3 px-4">Quantity</th>
                    <th className="text-right py-3 px-4">Unit Price</th>
                    <th className="text-right py-3 px-4">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {invoiceData.items.map((item, index) => (
                    <tr key={item.id} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{item.name}</p>
                            {item.originalPrice && (
                              <p className="text-xs text-gray-500 line-through">
                                ${item.originalPrice.toFixed(2)}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-3 px-4">{item.quantity}</td>
                      <td className="text-right py-3 px-4">${item.price.toFixed(2)}</td>
                      <td className="text-right py-3 px-4 font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end mb-6">
              <div className="w-full md:w-80 space-y-2">
                {invoiceData.savings > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Savings:</span>
                    <span className="text-green-600 font-semibold">
                      -${invoiceData.savings.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold text-gray-900">
                    ${invoiceData.subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax (8%):</span>
                  <span className="font-semibold text-gray-900">
                    ${invoiceData.tax.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping:</span>
                  <span className="font-semibold text-gray-900">
                    {invoiceData.shipping === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      `$${invoiceData.shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="border-t-2 border-gray-300 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total:</span>
                    <span className="text-2xl font-bold text-[#B12704]">
                      ${invoiceData.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 pt-6 mt-6 text-center text-gray-600 text-sm">
              <p className="mb-2">
                <strong>Thank you for your purchase!</strong>
              </p>
              <p>This is an automated invoice. Please keep this for your records.</p>
              <p className="mt-4">
                For any questions or concerns, please contact us at support@digimart.com
              </p>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="border-t border-gray-200 p-4 bg-gray-50 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-2 px-6 rounded-md transition-colors"
            >
              Close
            </button>
            <button
              onClick={handlePrint}
              className="bg-[#131921] hover:bg-[#232F3E] text-white font-semibold py-2 px-6 rounded-md transition-colors flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Print Invoice
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Invoice;

