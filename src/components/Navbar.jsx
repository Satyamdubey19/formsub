import  { useState } from "react";
import { UserCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900">
          MyLanding
        </h1>

        <div
          className="relative"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <button
            type="button"
            aria-label="Open account menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-slate-700 transition hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <UserCircle className="h-6 w-6" />
          </button>

          {open && (
            <div className="absolute right-0 top-full mt-2 w-44 rounded-2xl border border-slate-200 bg-white shadow-xl p-3">
              <button
                onClick={() => navigate("/admin-login")}
                className="w-full rounded-xl px-3 py-2 text-left text-slate-700 transition hover:bg-slate-100"
              >
                Login as Admin
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
