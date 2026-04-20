import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import {
  FiBook,
  FiBookOpen,
  FiCreditCard,
  FiGrid,
  FiLogOut,
  FiMenu,
  FiMoon,
  FiSun,
  FiUsers,
  FiUser,
  FiClipboard,
} from "react-icons/fi";
import AppButton from "./ui/AppButton";

const linksByRole = {
  admin: [
    { to: "/admin/dashboard", label: "Dashboard", icon: FiGrid },
    { to: "/admin/books", label: "Books", icon: FiBook },
    { to: "/admin/books/add", label: "Add Book", icon: FiBookOpen },
    { to: "/admin/members", label: "Members", icon: FiUsers },
    { to: "/admin/issues", label: "Issues", icon: FiClipboard },
    { to: "/admin/issues/overdue", label: "Overdue", icon: FiClipboard },
    { to: "/fines", label: "Fines", icon: FiCreditCard },
  ],
  member: [
    { to: "/dashboard", label: "Dashboard", icon: FiGrid },
    { to: "/catalog", label: "Catalog", icon: FiBookOpen },
    { to: "/my-books", label: "My Books", icon: FiBook },
    { to: "/my-history", label: "My History", icon: FiClipboard },
    { to: "/profile", label: "Profile", icon: FiUser },
  ],
};

export default function Layout() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const links = linksByRole[user.role];
  const currentPageLabel =
    links.find((item) => location.pathname.startsWith(item.to))?.label ||
    "Library";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-brand-800 flex">
      <aside
        className={`${open ? "translate-x-0" : "-translate-x-full"} fixed md:fixed md:translate-x-0 z-40 w-72 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 h-screen transition-transform duration-300`}
      >
        <div className="p-5 border-b border-slate-200 dark:border-slate-700">
          <div className="text-xs uppercase tracking-wider text-slate-500">
            Corporate Suite
          </div>
          <div className="mt-1 font-semibold text-brand-700 dark:text-white">
            Library Management
          </div>
        </div>
        <nav className="p-3 space-y-1">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition ${
                  isActive
                    ? "bg-slate-200 dark:bg-slate-700 text-brand-700 dark:text-white"
                    : "hover:bg-slate-100 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-200"
                }`
              }
              onClick={() => setOpen(false)}
            >
              <item.icon className="text-base" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 md:ml-72">
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-800/95 backdrop-blur border-b border-slate-200 dark:border-slate-700 p-4 flex items-center gap-3">
          <AppButton
            variant="secondary"
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <FiMenu />
          </AppButton>
          <div className="flex-1">
            <div className="text-xs uppercase text-slate-500">Library Portal</div>
            <div className="font-semibold">{currentPageLabel}</div>
          </div>
          <AppButton variant="secondary" onClick={toggleTheme}>
            {isDark ? <FiSun /> : <FiMoon />}
          </AppButton>
          <div className="hidden sm:block text-sm text-slate-600 dark:text-slate-300">
            {user.name}
          </div>
          <AppButton variant="secondary" onClick={logout}>
            <FiLogOut />
          </AppButton>
        </header>
        <div className="p-4 md:p-6 page-enter">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
