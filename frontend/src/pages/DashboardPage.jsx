import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Plus, AlertCircle, CheckCircle2, Clock, Layers, ArrowUpRight, Zap } from 'lucide-react';
import { useState } from 'react';
import CreateProjectModal from '../components/CreateProjectModal';

export default function DashboardPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);

  const { data: stats } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => api.get('/users/dashboard').then(r => r.data)
  });

  const { data: projects } = useQuery({
    queryKey: ['projects'],
    queryFn: () => api.get('/projects').then(r => r.data)
  });

  const statusCount = (s) =>
    stats?.tasksByStatus?.find(x => x.status === s)?._count?.status || 0;

  const statCards = [
    { label: 'Projects', value: projects?.length || 0, icon: Layers, color: 'text-brand-600', bg: 'bg-brand-50 dark:bg-brand-900/30', border: 'border-brand-100 dark:border-brand-900' },
    { label: 'To Do', value: statusCount('TODO'), icon: Clock, color: 'text-slate-500 dark:text-slate-400', bg: 'bg-slate-50 dark:bg-slate-800', border: 'border-slate-100 dark:border-slate-700' },
    { label: 'In Progress', value: statusCount('IN_PROGRESS'), icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/30', border: 'border-blue-100 dark:border-blue-900' },
    { label: 'Overdue', value: stats?.overdueTasks || 0, icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/30', border: 'border-red-100 dark:border-red-900' },
    { label: 'Completed', value: statusCount('DONE'), icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/30', border: 'border-emerald-100 dark:border-emerald-900' },
  ];

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="p-8 max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex items-start justify-between mb-10">
        <div>
          <p className="text-sm font-medium text-brand-600 dark:text-brand-400 mb-1">{greeting} 👋</p>
          <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
            {user?.name?.split(' ')[0]}'s Workspace
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
            Here's what's happening across your projects today
          </p>
        </div>
        <button onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40">
          <Plus size={16} /> New Project
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4 mb-10">
        {statCards.map(({ label, value, icon: Icon, color, bg, border }) => (
          <div key={label}
            className={`bg-white dark:bg-slate-900 rounded-2xl border ${border} p-5 hover:shadow-md transition-all`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${bg}`}>
              <Icon size={20} className={color} />
            </div>
            <div className="text-3xl font-display font-bold text-slate-900 dark:text-white">{value}</div>
            <div className="text-xs font-medium text-slate-400 dark:text-slate-500 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Projects */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">Projects</h2>
        <Link to="/projects" className="text-sm text-brand-600 dark:text-brand-400 font-medium hover:underline">
          View all →
        </Link>
      </div>

      {projects?.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
          <div className="w-14 h-14 bg-brand-50 dark:bg-brand-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Zap size={24} className="text-brand-600" />
          </div>
          <p className="text-slate-700 dark:text-slate-300 font-semibold text-lg">No projects yet</p>
          <p className="text-slate-400 text-sm mt-1">Create your first project and invite your team</p>
          <button onClick={() => setShowModal(true)}
            className="mt-5 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-brand-500/25">
            Create Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {projects?.map(project => {
            const myRole = project.members.find(m => m.userId === user?.id)?.role;
            const totalTasks = project._count.tasks;
            const doneTasks = project.tasks?.filter(t => t.status === 'DONE').length || 0;
            const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

            return (
              <Link key={project.id} to={`/projects/${project.id}`}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 p-5 hover:border-brand-200 dark:hover:border-brand-800 hover:shadow-lg hover:shadow-brand-500/5 transition-all group">

                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white font-display font-bold text-sm shadow-md shadow-brand-500/30">
                    {project.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                      myRole === 'ADMIN'
                        ? 'bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}>
                      {myRole}
                    </span>
                    <ArrowUpRight size={16} className="text-slate-300 group-hover:text-brand-500 transition-colors" />
                  </div>
                </div>

                <h3 className="font-display font-bold text-slate-900 dark:text-white mb-1 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-slate-400 mb-4 line-clamp-1">
                  {project.description || 'No description'}
                </p>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Progress</span>
                    <span className="font-semibold text-slate-600 dark:text-slate-300">{progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5">
                    <div className="bg-brand-500 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }} />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-1.5">
                    {project.members.slice(0, 3).map(m => (
                      <div key={m.id} title={m.user.name}
                        className="w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-600 dark:text-brand-400 text-xs font-bold flex items-center justify-center border-2 border-white dark:border-slate-900">
                        {m.user.name[0].toUpperCase()}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">{totalTasks} tasks</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {showModal && (
        <CreateProjectModal onClose={() => setShowModal(false)} onCreated={() => qc.invalidateQueries(['projects'])} />
      )}
    </div>
  );
}