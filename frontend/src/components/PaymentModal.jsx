import { useState } from "react";

const PaymentModal = ({ show, onClose, onPay }) => {
  const [loading, setLoading] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");

  if (!show) return null;

  const handlePayment = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000)); // fake delay
    setLoading(false);
    onPay(); // calls fake backend pay
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-96 shadow-xl">
        <h2 className="text-lg font-semibold mb-4">Dummy Payment</h2>

        <label className="block mb-2 text-sm">Name on Card</label>
        <input
          className="border p-2 w-full mb-3 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="block mb-2 text-sm">Card Number</label>
        <input
          className="border p-2 w-full mb-3 rounded"
          value={cardNumber}
          maxLength="16"
          onChange={(e) => setCardNumber(e.target.value)}
        />

        <label className="block mb-2 text-sm">CVV</label>
        <input
          className="border p-2 w-32 mb-4 rounded"
          maxLength="3"
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
        />

        <div className="flex justify-between">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">
            Cancel
          </button>

          <button
            onClick={handlePayment}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            {loading ? "Processing..." : "Pay Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
