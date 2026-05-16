import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LayoutDashboard, LogOut, Zap, Sun, Moon, FolderKanban, ClipboardList } from 'lucide-react';

export default function Layout() {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex flex-col">

        {/* Logo */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-md shadow-brand-500/30">
                <Zap size={16} className="text-white" fill="white" />
              </div>
              <span className="text-lg font-display font-bold text-slate-900 dark:text-white tracking-tight">
                NexTask
              </span>
            </div>
            <button onClick={toggle}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              {dark
                ? <Sun size={15} className="text-amber-400" />
                : <Moon size={15} className="text-slate-400" />}
            </button>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 rounded-lg px-3 py-2">
            <div className="w-6 h-6 rounded-md bg-brand-100 dark:bg-brand-900 text-brand-600 dark:text-brand-400 text-xs font-bold flex items-center justify-center">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5">
          <p className="text-xs font-bold text-slate-400 dark:text-slate-600 uppercase tracking-widest px-3 py-2">
            Workspace
          </p>

          {[
            { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
            { to: '/projects', icon: FolderKanban, label: 'Projects', end: false },
            { to: '/my-tasks', icon: ClipboardList, label: 'My Tasks', end: false },
          ].map(({ to, icon: Icon, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}>
              {({ isActive }) => (
                <>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                    isActive ? 'bg-brand-100 dark:bg-brand-900/50' : 'bg-transparent'
                  }`}>
                    <Icon size={16} />
                  </div>
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-slate-100 dark:border-slate-800">
          <button onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 dark:hover:text-red-400 transition-all">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center">
              <LogOut size={16} />
            </div>
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto bg-slate-50 dark:bg-slate-950">
        <Outlet />
      </main>
    </div>
  );
}