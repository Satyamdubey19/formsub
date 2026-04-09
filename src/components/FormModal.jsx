import { useState } from "react";
import { useNavigate } from "react-router-dom";

const FormModal = ({ closeModal }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    number: "",
    amount: "",
    description: "",
  });
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    if (!value.trim()) {
      return "This field is required.";
    }

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return "Enter a valid email address.";
      }
    }

    if (name === "number") {
      const phoneRegex = /^\+?[0-9]{7,15}$/;
      if (!phoneRegex.test(value)) {
        return "Enter a valid phone number.";
      }
    }

    if (name === "amount") {
      const amountRegex = /^[0-9]+(?:\.[0-9]{1,2})?$/;
      if (!amountRegex.test(value)) {
        return "Enter a valid amount.";
      }
    }

    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      number: validateField("number", formData.number),
      amount: validateField("amount", formData.amount),
      description: validateField("description", formData.description),
    };

    const filteredErrors = Object.fromEntries(
      Object.entries(validationErrors).filter(([, value]) => value),
    );

    if (Object.keys(filteredErrors).length) {
      setErrors(filteredErrors);
      return;
    }

    console.log(formData);
    closeModal();
    navigate("/payment", {
      state: { amount: formData.amount, name: formData.name },
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-200">
        <h2 className="text-2xl font-semibold mb-4 text-center text-slate-900">
          Fill Your Details
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              aria-invalid={errors.name ? "true" : "false"}
            />
            {errors.name && (
              <p className="mt-2 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              aria-invalid={errors.email ? "true" : "false"}
            />
            {errors.email && (
              <p className="mt-2 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <input
              type="tel"
              name="number"
              placeholder="Enter Phone Number"
              value={formData.number}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              aria-invalid={errors.number ? "true" : "false"}
            />
            {errors.number && (
              <p className="mt-2 text-sm text-red-600">{errors.number}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              name="amount"
              placeholder="Enter Amount"
              value={formData.amount}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              aria-invalid={errors.amount ? "true" : "false"}
            />
            {errors.amount && (
              <p className="mt-2 text-sm text-red-600">{errors.amount}</p>
            )}
          </div>

          <div>
            <textarea
              name="description"
              placeholder="Enter Description"
              value={formData.description}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              rows="3"
              aria-invalid={errors.description ? "true" : "false"}
            />
            {errors.description && (
              <p className="mt-2 text-sm text-red-600">{errors.description}</p>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <button
              type="submit"
              className="w-full rounded-2xl bg-emerald-600 px-4 py-3 text-white transition hover:bg-emerald-700 sm:w-auto"
            >
              Send
            </button>

            <button
              type="button"
              onClick={closeModal}
              className="w-full rounded-2xl bg-slate-200 px-4 py-3 text-slate-700 transition hover:bg-slate-300 sm:w-auto"
            >
              Close
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormModal;
