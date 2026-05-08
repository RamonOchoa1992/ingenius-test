'use client';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { projectSchema, ProjectFormData } from '@/schemas/projectSchema';
import { projectService } from '@/services/projectService';
import { useProjectStore } from '@/store/useProjectStore';
import { supabase } from '@/lib/supabase';

export const CreateProjectForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const { addProject } = useProjectStore();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormData>({
    resolver: yupResolver(projectSchema),
  });

  const onSubmit = async (data: ProjectFormData) => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: newProject, error } = await projectService.createProject(
      data,
      user.id,
    );

    if (!error && newProject) {
      addProject(newProject);
      onSuccess();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='space-y-4 bg-white p-6 rounded-lg shadow-md'
    >
      <div>
        <label className='block text-sm font-medium text-gray-700'>
          Nombre del Proyecto
        </label>
        <input
          {...register('name')}
          className={`mt-1 block w-full rounded-md border p-2 ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.name && (
          <p className='text-red-500 text-xs mt-1'>{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className='block text-sm font-medium text-gray-700'>
          Descripción
        </label>
        <textarea
          {...register('description')}
          className={`mt-1 block w-full rounded-md border p-2 ${errors.description ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.description && (
          <p className='text-red-500 text-xs mt-1'>
            {errors.description.message}
          </p>
        )}
      </div>

      <button
        type='submit'
        disabled={isSubmitting}
        className='w-full bg-indigo-600 text-white p-2 rounded-md hover:bg-indigo-700 disabled:bg-gray-400 cursor-pointer'
      >
        {isSubmitting ? 'Creando...' : 'Crear Proyecto'}
      </button>
    </form>
  );
};
