'use client';

import { useState, useEffect } from 'react';
import { useProjectStore, Task } from '@/store/useProjectStore';
import { taskService } from '@/services/taskService';
import { Modal } from '@/components/Modal';
import { CreateTaskForm } from '@/components/CreateTaskForm';
import { ConfirmModal } from '@/components/ConfirmModal';

interface TaskColumnProps {
  title: string;
  color: string;
  tasks: Task[];
  isArchived: boolean;
  onUpdate: (taskId: string, updates: Partial<Task>) => void;
  onDelete: (taskId: string) => void;
}

export const ProjectDetail = () => {
  const {
    currentProject,
    tasks,
    setTasks,
    updateTaskInStore,
    removeTaskFromStore,
  } = useProjectStore();

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fetchTasks = async () => {
      if (currentProject) {
        const { data, error } = await taskService.getTasksByProject(
          currentProject.id,
        );
        if (data) setTasks(data as Task[]);
        if (error) console.error(error);
      }
    };
    fetchTasks();
  }, [currentProject, setTasks]);

  const handleUpdateTask = async (taskId: string, updates: Partial<Task>) => {
    updateTaskInStore(taskId, updates);
    const { error } = await taskService.updateTask(taskId, updates);
    if (error) alert('Error al actualizar la tarea');
  };

  const handleDeleteClick = (taskId: string) => {
    setTaskToDelete(taskId);
  };

  const confirmDelete = async () => {
    if (!taskToDelete) return;
    setIsDeleting(true);

    removeTaskFromStore(taskToDelete);
    const { error } = await taskService.deleteTask(taskToDelete);

    if (error) alert('Error en el servidor al eliminar');

    setIsDeleting(false);
    setTaskToDelete(null);
  };

  if (!currentProject) {
    return (
      <div className='flex items-center justify-center h-full text-gray-400 font-medium'>
        Selecciona un proyecto para comenzar
      </div>
    );
  }

  const tasksByStatus = {
    pending: tasks.filter((t) => t.status === 'pending'),
    in_progress: tasks.filter((t) => t.status === 'in_progress'),
    completed: tasks.filter((t) => t.status === 'completed'),
  };

  return (
    <div className='space-y-6 animate-modal-in'>
      <div className='flex justify-between items-center border-b border-gray-100 pb-6'>
        <div>
          <div className='flex items-center gap-3'>
            <h1 className='text-3xl font-bold text-gray-900'>
              {currentProject.name}
            </h1>
            {currentProject.is_archived && (
              <span className='bg-gray-100 text-gray-500 text-[10px] px-2 py-1 rounded-full border border-gray-200 font-bold uppercase tracking-tighter'>
                Archivado
              </span>
            )}
          </div>
          <p className='text-gray-500 mt-1'>{currentProject.description}</p>
        </div>

        {!currentProject.is_archived && (
          <button
            onClick={() => setIsTaskModalOpen(true)}
            className='bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition-all shadow-md active:scale-95 cursor-pointer'
          >
            + Nueva Tarea
          </button>
        )}
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {(['pending', 'in_progress', 'completed'] as const).map((status) => (
          <TaskColumn
            key={status}
            title={
              status === 'pending'
                ? 'Pendientes'
                : status === 'in_progress'
                  ? 'En Progreso'
                  : 'Completadas'
            }
            color={
              status === 'pending'
                ? 'bg-amber-400'
                : status === 'in_progress'
                  ? 'bg-blue-500'
                  : 'bg-emerald-500'
            }
            tasks={tasksByStatus[status]}
            isArchived={currentProject.is_archived}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteClick}
          />
        ))}
      </div>

      {/* Modal para crear tareas (Este sí usa el Modal base) */}
      <Modal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        title='Crear Nueva Tarea'
      >
        <CreateTaskForm onSuccess={() => setIsTaskModalOpen(false)} />
      </Modal>

      <ConfirmModal
        isOpen={!!taskToDelete}
        onClose={() => setTaskToDelete(null)}
        onConfirm={confirmDelete}
        isLoading={isDeleting}
        title='¿Eliminar tarea?'
        message='Esta acción no se puede deshacer.'
        confirmText='Sí, eliminar'
      />
    </div>
  );
};

// Subcomponente TaskColumn igual que antes...
const TaskColumn = ({
  title,
  color,
  tasks,
  isArchived,
  onUpdate,
  onDelete,
}: TaskColumnProps) => (
  <div className='bg-slate-50/50 rounded-3xl p-5 min-h-[600px] border border-slate-100'>
    <div className='flex items-center gap-2 mb-6 px-1'>
      <span className={`w-2.5 h-2.5 rounded-full ${color}`}></span>
      <h3 className='font-bold text-slate-600 uppercase text-[11px] tracking-[0.15em]'>
        {title}
      </h3>
      <span className='ml-auto bg-white text-slate-400 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-slate-100'>
        {tasks.length}
      </span>
    </div>
    <div className='space-y-4'>
      {tasks.map((task) => (
        <div
          key={task.id}
          className='bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-all group relative'
        >
          <div className='flex justify-between items-start mb-4'>
            <p className='font-bold text-slate-800 leading-tight'>
              {task.name}
            </p>
            {!isArchived && (
              <button
                onClick={() => onDelete(task.id)}
                className='text-slate-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-full transition-all cursor-pointer'
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  className='h-5 w-5'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={1.5}
                    d='M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
                  />
                </svg>
              </button>
            )}
          </div>
          <div className='space-y-3'>
            <div className='flex flex-col gap-1'>
              <label className='text-[9px] font-bold uppercase text-slate-400 ml-1'>
                Estado
              </label>
              <select
                disabled={isArchived}
                value={task.status}
                onChange={(e) =>
                  onUpdate(task.id, {
                    status: e.target.value as Task['status'],
                  })
                }
                className='text-xs bg-slate-50 border-none rounded-xl p-2 text-slate-600 focus:ring-2 focus:ring-indigo-500 cursor-pointer'
              >
                <option value='pending'>Pendiente</option>
                <option value='in_progress'>En Progreso</option>
                <option value='completed'>Completada</option>
              </select>
            </div>
            <div className='flex flex-col gap-1'>
              <label className='text-[9px] font-bold uppercase text-slate-400 ml-1'>
                Prioridad
              </label>
              <select
                disabled={isArchived}
                value={task.priority}
                onChange={(e) =>
                  onUpdate(task.id, {
                    priority: e.target.value as Task['priority'],
                  })
                }
                className={`text-xs border-none rounded-xl p-2 font-bold cursor-pointer ${task.priority === 'high' ? 'bg-red-50 text-red-600' : task.priority === 'medium' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'}`}
              >
                <option value='low'>Low Priority</option>
                <option value='medium'>Medium Priority</option>
                <option value='high'>High Priority</option>
              </select>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
