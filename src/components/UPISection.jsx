import { useState } from "react";

const UPISection = ({ onSuccess }) => {
  const [upi, setUpi] = useState("");
  const [error, setError] = useState("");

  const validateUPI = () => {
    const upiRegex = /^[\w.-]+@[\w.-]+$/;

    if (!upiRegex.test(upi)) {
      setError("Invalid UPI ID");
      return false;
    }

    setError("");
    return true;
  };

  const handlePay = () => {
    if (validateUPI()) {
      onSuccess();
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Pay via UPI ID</h2>

      <input
        type="text"
        value={upi}
        onChange={(e) => setUpi(e.target.value)}
        placeholder="example@upi"
        className="w-full p-3 border rounded-xl mb-2"
      />

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <button
        onClick={handlePay}
        className="w-full bg-green-600 text-white py-2 rounded-xl"
      >
        Pay via UPI
      </button>
    </div>
  );
};

export default UPISection;
