'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { taskSchema, TaskFormData } from '@/schemas/taskSchema';
import { taskService } from '@/services/taskService';
import { useProjectStore } from '@/store/useProjectStore';
import { supabase } from '@/lib/supabase';

export const CreateTaskForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const { currentProject, addTask } = useProjectStore();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<TaskFormData>({
    resolver: yupResolver(taskSchema),
    defaultValues: {
      status: 'pending',
      priority: 'medium',
      assigned_to: '', 
    },
  });

  useEffect(() => {
    const getCurrentUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        setValue('assigned_to', user.id);
      }
    };
    getCurrentUser();
  }, [setValue]);

  const onSubmit = async (data: TaskFormData) => {
    if (!currentProject) return;

    // Llamada al servicio con los datos validados
    const { data: newTask, error } = await taskService.createTask(
      data,
      currentProject.id,
    );

    if (!error && newTask) {
      addTask(newTask); 
      onSuccess(); 
    } else {
      console.error('Error al crear tarea:', error);
      alert('No se pudo crear la tarea. Verifica los permisos RLS.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-5'>
      <div>
        <label className='block text-sm font-semibold text-gray-700 mb-1'>
          Nombre de la tarea
        </label>
        <input
          {...register('name')}
          placeholder='Ej: Diseñar base de datos'
          className={`block w-full rounded-lg border p-2.5 text-sm transition-colors focus:border-indigo-500 focus:ring-indigo-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.name && (
          <p className='mt-1 text-xs text-red-600 font-medium'>
            {errors.name.message}
          </p>
        )}
      </div>

      <div className='grid grid-cols-2 gap-4'>
        <div>
          <label className='block text-sm font-semibold text-gray-700 mb-1'>
            Prioridad
          </label>
          <select
            {...register('priority')}
            className='block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500'
          >
            <option value='low'>Baja</option>
            <option value='medium'>Media</option>
            <option value='high'>Alta</option>
          </select>
        </div>

        <div>
          <label className='block text-sm font-semibold text-gray-700 mb-1'>
            Estado Inicial
          </label>
          <select
            {...register('status')}
            className='block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm focus:border-indigo-500 focus:ring-indigo-500'
          >
            <option value='pending'>Pendiente</option>
            <option value='in_progress'>En Progreso</option>
            <option value='completed'>Completada</option>
          </select>
        </div>
      </div>

      <input type='hidden' {...register('assigned_to')} />
      {errors.assigned_to && (
        <p className='text-center text-xs text-red-500 font-medium'>
          Error: Usuario no identificado.
        </p>
      )}

      <div className='pt-2'>
        <button
          type='submit'
          disabled={isSubmitting}
          className='w-full rounded-lg bg-indigo-600 px-5 py-2.5 text-center text-sm font-medium text-white transition-all hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 disabled:opacity-50 disabled:cursor-not-allowed'
        >
          {isSubmitting ? 'Guardando...' : 'Crear Tarea'}
        </button>
      </div>
    </form>
  );
};
