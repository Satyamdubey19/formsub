import { useState, useMemo } from "react";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("transactions");

  const [transactionSearch, setTransactionSearch] = useState("");
  const [methodFilter, setMethodFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [formSearch, setFormSearch] = useState("");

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
    {
      id: "TXN-1004",
      name: "Deepa Nair",
      amount: "₹3,200",
      method: "UPI",
      status: "Success",
      date: "2026-04-08",
    },
    {
      id: "TXN-1005",
      name: "Arjun Singh",
      amount: "₹1,500",
      method: "Credit Card",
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
    {
      id: "FORM-04",
      title: "Complaint Form",
      user: "Rohit Singh",
      submitted: "2026-04-07",
      summary: "Customer complaint regarding order delivery.",
    },
  ];

  const filteredTransactions = useMemo(() => {
    return transactions.filter((txn) => {
      const searchLower = transactionSearch.toLowerCase();
      const matchesSearch =
        txn.id.toLowerCase().includes(searchLower) ||
        txn.name.toLowerCase().includes(searchLower) ||
        txn.amount.toLowerCase().includes(searchLower);

      const matchesMethod =
        methodFilter === "All" || txn.method === methodFilter;
      const matchesStatus =
        statusFilter === "All" || txn.status === statusFilter;

      return matchesSearch && matchesMethod && matchesStatus;
    });
  }, [transactionSearch, methodFilter, statusFilter]);

  const filteredForms = useMemo(() => {
    return submittedForms.filter((form) => {
      const searchLower = formSearch.toLowerCase();
      return (
        form.title.toLowerCase().includes(searchLower) ||
        form.user.toLowerCase().includes(searchLower) ||
        form.id.toLowerCase().includes(searchLower)
      );
    });
  }, [formSearch]);

  const isTransactionFilterActive =
    transactionSearch || methodFilter !== "All" || statusFilter !== "All";
  const isFormFilterActive = formSearch;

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
            <div className="space-y-4">
              <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 transition focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-100">
                  <svg
                    className="h-5 w-5 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search by ID, name, or amount..."
                    value={transactionSearch}
                    onChange={(e) => setTransactionSearch(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-sm text-slate-900 placeholder-slate-400"
                  />
                  {transactionSearch && (
                    <button
                      onClick={() => setTransactionSearch("")}
                      className="text-slate-400 hover:text-slate-600 transition"
                      title="Clear search"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <select
                    value={methodFilter}
                    onChange={(e) => setMethodFilter(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:border-slate-300 transition cursor-pointer"
                  >
                    <option>All Methods</option>
                    <option>UPI</option>
                    <option>Credit Card</option>
                    <option>Net Banking</option>
                  </select>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:border-slate-300 transition cursor-pointer"
                  >
                    <option>All Status</option>
                    <option>Success</option>
                    <option>Pending</option>
                  </select>

                  {isTransactionFilterActive && (
                    <button
                      onClick={() => {
                        setTransactionSearch("");
                        setMethodFilter("All");
                        setStatusFilter("All");
                      }}
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100 transition"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>

                {isTransactionFilterActive && (
                  <div className="flex flex-wrap gap-2">
                    {transactionSearch && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                        Search: "{transactionSearch}"
                        <button
                          onClick={() => setTransactionSearch("")}
                          className="ml-1 hover:opacity-70 hover:scale-110 transition-transform"
                          title="Remove search filter"
                        >
                          <svg
                            className="h-3 w-3"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                          </svg>
                        </button>
                      </span>
                    )}
                    {methodFilter !== "All" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
                        Method: {methodFilter}
                        <button
                          onClick={() => setMethodFilter("All")}
                          className="ml-1 hover:opacity-70 hover:scale-110 transition-transform"
                          title="Remove method filter"
                        >
                          <svg
                            className="h-3 w-3"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                          </svg>
                        </button>
                      </span>
                    )}
                    {statusFilter !== "All" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                        Status: {statusFilter}
                        <button
                          onClick={() => setStatusFilter("All")}
                          className="ml-1 hover:opacity-70 hover:scale-110 transition-transform"
                          title="Remove status filter"
                        >
                          <svg
                            className="h-3 w-3"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                          </svg>
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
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
                    {filteredTransactions.length > 0 ? (
                      filteredTransactions.map((txn) => (
                        <tr
                          key={txn.id}
                          className="hover:bg-slate-50 transition"
                        >
                          <td className="px-4 py-4 text-sm text-slate-700 font-medium">
                            {txn.id}
                          </td>
                          <td className="px-4 py-4 text-sm text-slate-700">
                            {txn.name}
                          </td>
                          <td className="px-4 py-4 text-sm text-slate-700 font-medium">
                            {txn.amount}
                          </td>
                          <td className="px-4 py-4 text-sm text-slate-700">
                            {txn.method}
                          </td>
                          <td className="px-4 py-4 text-sm">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold transition ${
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
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan="6"
                          className="px-4 py-8 text-center text-sm text-slate-500"
                        >
                          <div className="flex flex-col items-center justify-center">
                            <svg
                              className="h-12 w-12 text-slate-300 mb-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            No transactions found. Try adjusting your filters.
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-2 text-sm text-slate-600">
                <span>
                  Showing{" "}
                  <span className="font-semibold text-slate-900">
                    {filteredTransactions.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-900">
                    {transactions.length}
                  </span>{" "}
                  transactions
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Forms Search */}
              <div className="space-y-3 rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 transition focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-100">
                  <svg
                    className="h-5 w-5 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search by form title, user name, or ID..."
                    value={formSearch}
                    onChange={(e) => setFormSearch(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-sm text-slate-900 placeholder-slate-400"
                  />
                  {formSearch && (
                    <button
                      onClick={() => setFormSearch("")}
                      className="text-slate-400 hover:text-slate-600 transition"
                      title="Clear search"
                    >
                      <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  )}
                </div>

                {isFormFilterActive && (
                  <div className="flex flex-wrap gap-2">
                    {formSearch && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                        Search: "{formSearch}"
                        <button
                          onClick={() => setFormSearch("")}
                          className="ml-1 hover:opacity-70 hover:scale-110 transition-transform"
                          title="Remove search filter"
                        >
                          <svg
                            className="h-3 w-3"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                          </svg>
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Forms List */}
              {filteredForms.length > 0 ? (
                <div className="space-y-3">
                  {filteredForms.map((form) => (
                    <div
                      key={form.id}
                      className="rounded-2xl border border-gray-200 bg-slate-50 p-5 transition hover:shadow-md hover:border-slate-300"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex-1">
                          <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
                            {form.id}
                          </p>
                          <h3 className="text-lg font-semibold text-slate-900 mt-1">
                            {form.title}
                          </h3>
                          <p className="text-slate-600 text-sm mt-1">
                            <span className="font-medium">Submitted by:</span>{" "}
                            {form.user}
                          </p>
                        </div>
                        <div className="text-sm text-slate-500 font-medium">
                          {form.submitted}
                        </div>
                      </div>
                      <p className="mt-4 text-slate-600 text-sm leading-relaxed">
                        {form.summary}
                      </p>
                      <button className="mt-4 rounded-lg bg-slate-900 text-white px-4 py-2 text-sm font-medium hover:bg-slate-800 transition">
                        View Full Form
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-slate-50 p-12">
                  <svg
                    className="h-16 w-16 text-slate-300 mb-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <p className="text-sm text-slate-500 text-center max-w-sm">
                    No forms found matching your search. Try adjusting your
                    search terms.
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-2 text-sm text-slate-600">
                <span>
                  Showing{" "}
                  <span className="font-semibold text-slate-900">
                    {filteredForms.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-slate-900">
                    {submittedForms.length}
                  </span>{" "}
                  forms
                </span>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
