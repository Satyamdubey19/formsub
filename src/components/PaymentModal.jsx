import { useEffect } from "react";

const PaymentModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white p-6 rounded-2xl shadow-lg text-center w-80">
        <h2 className="text-2xl font-bold text-green-600 mb-3">
          Payment Successful 🎉
        </h2>

        <p className="text-gray-600 mb-4">
          Your payment has been processed successfully.
        </p>

        <button
          onClick={onClose}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default PaymentModal;
