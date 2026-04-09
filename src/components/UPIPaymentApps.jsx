const UPIPaymentApps = ({ onSuccess }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3 text-center">
        Pay using UPI Apps
      </h2>

      <div className="flex gap-3">
        <button
          onClick={onSuccess}
          className="flex-1 bg-purple-600 text-white py-2 rounded-xl"
        >
          Google Pay
        </button>

        <button
          onClick={onSuccess}
          className="flex-1 bg-indigo-600 text-white py-2 rounded-xl"
        >
          PhonePe
        </button>

        <button
          onClick={onSuccess}
          className="flex-1 bg-blue-500 text-white py-2 rounded-xl"
        >
          Paytm
        </button>
      </div>
    </div>
  );
};

export default UPIPaymentApps;
