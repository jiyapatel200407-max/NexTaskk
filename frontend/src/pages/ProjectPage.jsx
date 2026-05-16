import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import TaskCard from '../components/TaskCard';
import CreateTaskModal from '../components/CreateTaskModal';
import InviteMemberModal from '../components/InviteMemberModal';
import { useState } from 'react';
import { Plus, UserPlus, ArrowLeft } from 'lucide-react';

const COLUMNS = [
  { id: 'TODO', label: '📋 To Do', color: 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800' },
  { id: 'IN_PROGRESS', label: '⚡ In Progress', color: 'bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900' },
  { id: 'IN_REVIEW', label: '🔍 In Review', color: 'bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900' },
  { id: 'DONE', label: '✅ Done', color: 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900' },
];

export default function ProjectPage() {
  const { projectId } = useParams();
  const { user } = useAuth();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);

  const { data: project, isLoading } = useQuery({
    queryKey: ['project', projectId],
    queryFn: () => api.get(`/projects/${projectId}`).then(r => r.data)
  });

  const updateTask = useMutation({
    mutationFn: ({ taskId, data }) => api.put(`/projects/${projectId}/tasks/${taskId}`, data),
    onSuccess: () => qc.invalidateQueries(['project', projectId])
  });

  if (isLoading) return (
    <div className="h-full flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-brand-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  const myRole = project?.members.find(m => m.userId === user?.id)?.role;
  const isAdmin = myRole === 'ADMIN';
  const tasksByStatus = (status) => project?.tasks.filter(t => t.status === status) || [];

  return (
    <div className="flex flex-col h-full">

      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-8 py-5">

        {/* Top row — back + title */}
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => navigate(-1)}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
            <ArrowLeft size={18} />
          </button>
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-md shadow-brand-500/30">
            {project?.name?.substring(0, 2).toUpperCase()}
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {project?.name}
          </h1>
          {isAdmin && (
            <span className="text-xs bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400 px-2 py-0.5 rounded-full font-semibold">
              Admin
            </span>
          )}
        </div>

        {/* Description */}
        {project?.description && (
          <p className="text-sm text-slate-500 dark:text-slate-400 ml-11 mb-3">
            {project.description}
          </p>
        )}

        {/* Members + Actions row */}
        <div className="flex items-center justify-between ml-11">

          {/* Member avatars */}
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {project?.members.map(m => (
                <div key={m.id}
                  title={`${m.user.name} (${m.role})`}
                  className="w-7 h-7 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 text-xs font-bold flex items-center justify-center border-2 border-white dark:border-slate-900">
                  {m.user.name[0].toUpperCase()}
                </div>
              ))}
            </div>
            <span className="text-xs text-slate-400 dark:text-slate-500">
              {project?.members.length} {project?.members.length === 1 ? 'member' : 'members'}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            {isAdmin && (
              <button onClick={() => setShowInviteModal(true)}
                className="flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded-xl text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <UserPlus size={14} /> Invite
              </button>
            )}
            <button onClick={() => setShowTaskModal(true)}
              className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white px-4 py-1.5 rounded-xl text-sm font-semibold transition-all shadow-md shadow-brand-500/25">
              <Plus size={14} /> Add Task
            </button>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto p-6">
        <div className="flex gap-4 h-full min-w-max">
          {COLUMNS.map(col => (
            <div key={col.id} className={`w-72 rounded-xl border ${col.color} flex flex-col`}>

              {/* Column header */}
              <div className="px-4 py-3 border-b border-inherit">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {col.label}
                  </h3>
                  <span className="text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 rounded-full px-2 py-0.5 font-medium">
                    {tasksByStatus(col.id).length}
                  </span>
                </div>
              </div>

              {/* Tasks */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2">
                {tasksByStatus(col.id).length === 0 ? (
                  <div className="text-center py-10 text-slate-300 dark:text-slate-700 text-xs">
                    No tasks
                  </div>
                ) : (
                  tasksByStatus(col.id).map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onStatusChange={(status) => updateTask.mutate({ taskId: task.id, data: { status } })}
                      isAdmin={isAdmin}
                      projectId={projectId}
                      currentUserId={user?.id}
                    />
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modals */}
      {showTaskModal && (
        <CreateTaskModal
          projectId={projectId}
          members={project?.members || []}
          onClose={() => setShowTaskModal(false)}
          onCreated={() => qc.invalidateQueries(['project', projectId])}
        />
      )}
      {showInviteModal && (
        <InviteMemberModal
          projectId={projectId}
          onClose={() => setShowInviteModal(false)}
          onInvited={() => qc.invalidateQueries(['project', projectId])}
        />
      )}
    </div>
  );
}