import React, { useState } from 'react';
import { Download, AlertCircle, CheckCircle, X } from 'lucide-react';
import jsPDF from 'jspdf';

const FeesActivity = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(null);

  // டேட்டாவை ஸ்டேட்டாக வைத்தால்தான் அப்டேட் ஆகும்
  const [fees, setFees] = useState([
    { id: 1, term: 'Term 1', date: 'April 05, 2026', amount: '₹15,000', status: 'Paid' },
    { id: 2, term: 'Term 2', date: 'July 15, 2026', amount: '₹15,000', status: 'Pending' },
  ]);

  const handleDownload = (item) => {
    const doc = new jsPDF();
    doc.text("EduSmart School Receipt", 20, 20);
    doc.text(`Term: ${item.term}`, 20, 30);
    doc.text(`Status: Paid`, 20, 40);
    doc.save(`Receipt_${item.term}.pdf`);
  };

  const handlePayment = () => {
    if (!selectedMethod) {
      alert("select any one payment method!");
      return;
    }
    setIsProcessing(true);
    
    // பேமெண்ட் நடப்பது போல ஒரு டிலே (2 வினாடி)
    setTimeout(() => {
      setFees(prevFees => prevFees.map(item => 
        item.term === 'Term 2' ? { ...item, status: 'Paid' } : item
      ));
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Fees Overview</h1>

      <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-lg w-full md:w-1/2">
        <p className="opacity-80">Total Outstanding</p>
        <h2 className="text-4xl font-bold mt-2">₹15,000</h2>
        <button onClick={() => setIsModalOpen(true)} className="mt-6 bg-white text-blue-600 px-6 py-2 rounded-xl font-bold">Pay Now</button>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mt-8 overflow-x-auto">
        <h3 className="text-lg font-bold mb-4">Payment History</h3>
        <table className="w-full text-left">
          <tbody>
            {fees.map((item) => (
              <tr key={item.id} className="border-b">
                <td className="py-4 font-medium">{item.term}</td>
                <td className="py-4 text-gray-500">{item.date}</td>
                <td className="py-4 font-bold">{item.amount}</td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.status === 'Paid' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                    {item.status}
                  </span>
                </td>
                <td className="py-4">
                  {item.status === 'Paid' && (
                    <button onClick={() => handleDownload(item)} className="text-blue-600 flex items-center gap-1 hover:underline"><Download size={18} /> Receipt</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0  flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded-3xl w-full max-w-md relative">
            <button onClick={() => { setIsModalOpen(false); setIsSuccess(false); }} className="absolute top-4 right-4"><X /></button>
            
            {isSuccess ? (
              <div className="text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold">Payment Successful!</h2>
                <p className="text-gray-500 mb-6">Transaction ID: #EDU123456</p>
                <button onClick={() => { setIsModalOpen(false); setIsSuccess(false); }} className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Back to Dashboard</button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-4">Payment Method</h2>
                <button onClick={() => setSelectedMethod('UPI')} className={`w-full p-4 border-2 rounded-2xl mb-2 ${selectedMethod === 'UPI' ? 'border-blue-600 bg-blue-50' : ''}`}>UPI / QR Code</button>
                <button onClick={() => setSelectedMethod('Card')} className={`w-full p-4 border-2 rounded-2xl mb-4 ${selectedMethod === 'Card' ? 'border-blue-600 bg-blue-50' : ''}`}>Credit / Debit Card</button>
                <button onClick={handlePayment} disabled={isProcessing} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold">
                  {isProcessing ? "Processing..." : "Pay ₹15,000 Now"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FeesActivity;