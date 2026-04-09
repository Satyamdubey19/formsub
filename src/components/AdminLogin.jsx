import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateLogin = () => {
    const validationErrors = {};

    if (!data.username.trim()) {
      validationErrors.username = "Please enter your username.";
    }

    if (!data.password) {
      validationErrors.password = "Please enter your password.";
    } else if (data.password.length < 4) {
      validationErrors.password = "Password must be at least 4 characters.";
    }

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!validateLogin()) return;

    if (data.username === "admin" && data.password === "1234") {
      navigate("/admin-panel");
    } else {
      setErrors({ form: "Invalid credentials. Please try again." });
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-50">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-[90%] max-w-md border border-slate-200">
        <h2 className="text-2xl font-semibold mb-6 text-center text-slate-900">
          Admin Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <input
              type="text"
              name="username"
              placeholder="Enter Username"
              value={data.username}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              aria-invalid={errors.username ? "true" : "false"}
            />
            {errors.username && (
              <p className="mt-2 text-sm text-red-600">{errors.username}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={data.password}
              onChange={handleChange}
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
              aria-invalid={errors.password ? "true" : "false"}
            />
            {errors.password && (
              <p className="mt-2 text-sm text-red-600">{errors.password}</p>
            )}
          </div>

          {errors.form && (
            <div className="rounded-2xl bg-red-50 p-3 text-sm text-red-700">
              {errors.form}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-2xl shadow-sm transition hover:bg-blue-700"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
