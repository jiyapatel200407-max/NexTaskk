import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, AlertCircle, UserX, Zap } from 'lucide-react';

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [errorType, setErrorType] = useState('');

  const onSubmit = async (data) => {
    try {
      setError(''); setErrorType('');
      const res = await api.post('/auth/login', data);
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      const status = err.response?.status;
      const serverMsg = err.response?.data?.error || err.response?.data?.errors?.[0]?.msg;

      if (!err.response) {
        setErrorType('general');
        setError('Cannot reach the server. Start the backend (npm run dev in backend/) and try again.');
      } else if (status === 401) {
        setErrorType('wrong_password');
        setError('Incorrect email or password. Please try again.');
      } else if (status === 404) {
        setErrorType('not_found');
        setError('No account found with this email.');
      } else if (status === 400) {
        setErrorType('general');
        setError(serverMsg || 'Invalid email or password format.');
      } else if (status === 500) {
        setErrorType('general');
        setError(
          serverMsg === 'Server error'
            ? 'Server error — check that the database is running and DATABASE_URL is set in backend/.env'
            : (serverMsg || 'Something went wrong. Please try again.')
        );
      } else {
        setErrorType('general');
        setError(serverMsg || 'Something went wrong. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">

      {/* Left Panel — Branding */}
      <div className="hidden lg:flex w-1/2 bg-brand-600 relative overflow-hidden flex-col justify-between p-12">
        {/* Grid texture */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        {/* Gradient orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-brand-400 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-800 rounded-full blur-3xl opacity-40" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap size={22} className="text-white" fill="white" />
            </div>
            <span className="text-2xl font-display font-bold text-white tracking-tight">NexTask</span>
          </div>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-display font-bold text-white leading-tight mb-6">
            Ship faster.<br />
            <span className="text-blue-200">Together.</span>
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed max-w-sm">
            The modern workspace for high-performing teams. Organize, assign, and track — all in one place.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            {['Kanban Board', 'Role-Based Access', 'Dark Mode', 'Real-time Tracking'].map(f => (
              <span key={f} className="bg-white/15 text-white text-xs px-3 py-1.5 rounded-full font-medium">
                ✓ {f}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-blue-200 text-sm">
          © 2026 NexTask · Built for teams that move fast
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 relative">

        {/* Theme toggle */}
        <button onClick={toggle}
          className="absolute top-6 right-6 p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all">
          {dark ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-slate-500" />}
        </button>

        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
              <Zap size={18} className="text-white" fill="white" />
            </div>
            <span className="text-xl font-display font-bold text-slate-900 dark:text-white">NexTask</span>
          </div>

          <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
            Welcome back
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Sign in to your workspace
          </p>

          {/* Errors */}
          {errorType === 'wrong_password' && (
            <div className="flex items-start gap-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-5">
              <AlertCircle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-700 dark:text-red-400 text-sm font-semibold">Incorrect credentials</p>
                <p className="text-red-500 dark:text-red-400 text-xs mt-0.5">{error}</p>
              </div>
            </div>
          )}
          {errorType === 'not_found' && (
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-5">
              <div className="flex items-start gap-3 mb-3">
                <UserX size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-amber-700 dark:text-amber-400 text-sm font-semibold">No account found</p>
                  <p className="text-amber-600 dark:text-amber-400 text-xs mt-0.5">{error}</p>
                </div>
              </div>
              <button onClick={() => navigate('/signup')}
                className="w-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium py-2 rounded-lg transition-colors">
                Create an account →
              </button>
            </div>
          )}
          {errorType === 'general' && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm p-4 rounded-xl mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Email address
              </label>
              <input
                {...register('email', { required: 'Email is required' })}
                type="email" placeholder="you@company.com"
                className={`w-full border rounded-xl px-4 py-3 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all
                  ${errorType ? 'border-red-300 dark:border-red-700' : 'border-slate-200 dark:border-slate-700'}`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Password
              </label>
              <input
                {...register('password', { required: 'Password is required' })}
                type="password" placeholder="••••••••"
                className={`w-full border rounded-xl px-4 py-3 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all
                  ${errorType === 'wrong_password' ? 'border-red-300 dark:border-red-700' : 'border-slate-200 dark:border-slate-700'}`}
              />
              {errors.password && <p className="text-red-500 text-xs mt-1.5">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-xl py-3 text-sm font-semibold transition-all shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 disabled:opacity-60 disabled:cursor-not-allowed">
              {isSubmitting ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
            New to NexTask?{' '}
            <Link to="/signup" className="text-brand-600 dark:text-brand-400 font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}