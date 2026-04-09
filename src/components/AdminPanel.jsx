import { useState } from "react";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("transactions");

  const transactions = [
    {
      id: "TXN-1001",
      name: "Rohan Sharma",
      amount: "₹2,350",
      method: "UPI",
      status: "Success",
      date: "2026-04-07",
    },
    {
      id: "TXN-1002",
      name: "Sneha Patel",
      amount: "₹1,150",
      method: "Credit Card",
      status: "Success",
      date: "2026-04-08",
    },
    {
      id: "TXN-1003",
      name: "Amit Verma",
      amount: "₹4,800",
      method: "Net Banking",
      status: "Pending",
      date: "2026-04-09",
    },
  ];

  const submittedForms = [
    {
      id: "FORM-01",
      title: "Registration Form",
      user: "Rohit Singh",
      submitted: "2026-04-06",
      summary: "New user registration with address and contact details.",
    },
    {
      id: "FORM-02",
      title: "Feedback Form",
      user: "Priya Menon",
      submitted: "2026-04-08",
      summary: "Customer feedback on product experience.",
    },
    {
      id: "FORM-03",
      title: "Support Request",
      user: "Karan Joshi",
      submitted: "2026-04-09",
      summary: "Request for support regarding payment confirmation.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold">
            A
          </div>
          <div>
            <p className="text-sm text-slate-500">Admin Panel</p>
            <h1 className="text-xl font-semibold text-slate-900">
               Admin Dashboard
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200">
            Logout
          </button>
          <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
              U
            </span>
            <div className="text-left text-sm">
              <p className="font-medium text-slate-900">Admin User</p>
              <p className="text-slate-500">Super Admin</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-6 px-6 py-8">
        <aside className="w-72 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Menu
          </p>
          <button
            className={`mb-3 flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-medium transition ${
              activeTab === "transactions"
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
            onClick={() => setActiveTab("transactions")}
          >
            <span>Transactions</span>
            <span className="text-sm text-slate-400">›</span>
          </button>
          <button
            className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-medium transition ${
              activeTab === "viewForms"
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
            onClick={() => setActiveTab("viewForms")}
          >
            <span>View Forms</span>
            <span className="text-sm text-slate-400">›</span>
          </button>
        </aside>

        <main className="flex-1 rounded-3xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                {activeTab === "transactions"
                  ? "Payment Details"
                  : "Submitted Forms"}
              </h2>
              <p className="text-slate-500">
                {activeTab === "transactions"
                  ? "Review recent transactions and payment status."
                  : "Browse the latest submitted forms from users."}
              </p>
            </div>
          </div>

          {activeTab === "transactions" ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr className="bg-slate-100 text-left text-sm text-slate-600">
                    <th className="px-4 py-3">Transaction ID</th>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Method</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {transactions.map((txn) => (
                    <tr key={txn.id} className="hover:bg-slate-50">
                      <td className="px-4 py-4 text-sm text-slate-700">
                        {txn.id}
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-700">
                        {txn.name}
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-700">
                        {txn.amount}
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-700">
                        {txn.method}
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            txn.status === "Success"
                              ? "bg-emerald-100 text-emerald-700"
                              : txn.status === "Pending"
                                ? "bg-amber-100 text-amber-700"
                                : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {txn.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-slate-500">
                        {txn.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="space-y-4">
              {submittedForms.map((form) => (
                <div
                  key={form.id}
                  className="rounded-2xl border border-gray-200 bg-slate-50 p-5"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-slate-500">{form.id}</p>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {form.title}
                      </h3>
                      <p className="text-slate-600">Submitted by {form.user}</p>
                    </div>
                    <div className="text-sm text-slate-500">
                      {form.submitted}
                    </div>
                  </div>
                  <p className="mt-4 text-slate-600">{form.summary}</p>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
