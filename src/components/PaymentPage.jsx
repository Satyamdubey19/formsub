import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import UPISection from "./UPISection";
import CardPayment from "./CardsPayment";
import UPIPaymentApps from "./UPIPaymentApps";
import PaymentModal from "./PaymentModal";

const PaymentPage = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const amount = location.state?.amount || "";
  const payerName = location.state?.name || "";

  const handleCloseModal = () => {
    setShowModal(false);

    navigate("/");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold">Payment Page</h1>
          {amount ? (
            <p className="mt-2 text-slate-600">
              {payerName ? `${payerName}, ` : ""}amount to pay:{" "}
              <span className="font-semibold text-slate-900">₹{amount}</span>
            </p>
          ) : (
            <p className="mt-2 text-slate-600">
              No amount was passed from the form.
            </p>
          )}
        </div>

        <UPISection onSuccess={() => setShowModal(true)} />

        <div className="my-6 border-t"></div>

        <CardPayment onSuccess={() => setShowModal(true)} />

        <div className="my-6 border-t"></div>

        <UPIPaymentApps onSuccess={() => setShowModal(true)} />
      </div>

      <PaymentModal isOpen={showModal} onClose={handleCloseModal} />
    </div>
  );
};

export default PaymentPage;
