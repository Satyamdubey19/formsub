import { useState } from "react";

const CardPayment = ({ onSuccess }) => {
  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const [error, setError] = useState("");

  const validateCard = () => {
    const cardNumberValid = /^\d{16}$/.test(card.number);
    const cvvValid = /^\d{3}$/.test(card.cvv);
    const expiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry);

    if (!cardNumberValid) return "Invalid card number";
    if (!cvvValid) return "Invalid CVV";
    if (!expiryValid) return "Invalid expiry date";

    return "";
  };

  const handlePay = () => {
    const validationError = validateCard();

    if (validationError) {
      setError(validationError);
    } else {
      setError("");
      onSuccess();
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Pay via Card</h2>

      <input
        type="text"
        placeholder="Card Number"
        onChange={(e) => setCard({ ...card, number: e.target.value })}
        className="w-full p-3 border rounded-xl mb-2"
      />

      <input
        type="text"
        placeholder="Card Holder Name"
        onChange={(e) => setCard({ ...card, name: e.target.value })}
        className="w-full p-3 border rounded-xl mb-2"
      />

      <div className="flex gap-3 mb-2">
        <input
          type="text"
          placeholder="MM/YY"
          onChange={(e) => setCard({ ...card, expiry: e.target.value })}
          className="w-1/2 p-3 border rounded-xl"
        />

        <input
          type="text"
          placeholder="CVV"
          onChange={(e) => setCard({ ...card, cvv: e.target.value })}
          className="w-1/2 p-3 border rounded-xl"
        />
      </div>

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <button
        onClick={handlePay}
        className="w-full bg-blue-600 text-white py-2 rounded-xl"
      >
        Pay via Card
      </button>
    </div>
  );
};

export default CardPayment;
