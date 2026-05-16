import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Zap } from 'lucide-react';

export default function SignupPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const { login } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectMessage = location.state?.message;
  const [error, setError] = useState('');

  const onSubmit = async (data) => {
    try {
      setError('');
      const res = await api.post('/auth/signup', data);
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Signup failed');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-300">

      {/* Left Panel */}
      <div className="hidden lg:flex w-1/2 bg-brand-600 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="absolute top-20 right-20 w-64 h-64 bg-brand-400 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-blue-800 rounded-full blur-3xl opacity-40" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap size={22} className="text-white" fill="white" />
            </div>
            <span className="text-2xl font-display font-bold text-white">NexTask</span>
          </div>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-display font-bold text-white leading-tight mb-6">
            Your team's<br />
            <span className="text-blue-200">command center.</span>
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed max-w-sm">
            Join thousands of teams managing projects, tracking tasks, and shipping work — faster than ever.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-10">
            {[
              { label: 'Projects', value: 'Unlimited' },
              { label: 'Members', value: 'Unlimited' },
              { label: 'Storage', value: 'Free' },
              { label: 'Setup', value: '< 2 min' },
            ].map(stat => (
              <div key={stat.label} className="bg-white/10 rounded-xl p-4">
                <div className="text-white font-display font-bold text-xl">{stat.value}</div>
                <div className="text-blue-200 text-sm mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-blue-200 text-sm">
          © 2026 NexTask · Free forever for small teams
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col justify-center items-center p-8 relative">
        <button onClick={toggle}
          className="absolute top-6 right-6 p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all">
          {dark ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-slate-500" />}
        </button>

        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center">
              <Zap size={18} className="text-white" fill="white" />
            </div>
            <span className="text-xl font-display font-bold text-slate-900 dark:text-white">NexTask</span>
          </div>

          <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-1">
            Get started free
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Create your workspace in seconds
          </p>

          {redirectMessage && (
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 text-sm p-4 rounded-xl mb-5">
              {redirectMessage}
            </div>
          )}

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm p-4 rounded-xl mb-5">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Full Name
              </label>
              <input
                {...register('name', { required: 'Name is required' })}
                placeholder="John Doe"
                className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1.5">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Work Email
              </label>
              <input
                {...register('email', { required: 'Email is required' })}
                type="email" placeholder="you@company.com"
                className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Password
              </label>
              <input
                {...register('password', { required: 'Password required', minLength: { value: 6, message: 'Min 6 characters' } })}
                type="password" placeholder="Min. 6 characters"
                className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
              />
              {errors.password && <p className="text-red-500 text-xs mt-1.5">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={isSubmitting}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-xl py-3 text-sm font-semibold transition-all shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 disabled:opacity-60">
              {isSubmitting ? 'Creating workspace...' : 'Create Account →'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-600 dark:text-brand-400 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}