'use client';
import { useState, useEffect } from 'react';
import { projectService } from '@/services/projectService';
import { useProjectStore } from '@/store/useProjectStore';
import { Modal } from '@/components/Modal';
import { CreateProjectForm } from '@/components/CreateProjectForm';

export const Sidebar = () => {
  const { projects, setProjects, setCurrentProject, loading, setLoading } =
    useProjectStore();

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      const { data } = await projectService.getMyProjects();
      if (data) setProjects(data);
      setLoading(false);
    };
    fetchProjects();
  }, [setProjects, setLoading]);

  return (
    <>
      <aside className='w-64 bg-gray-900 h-screen p-4 text-white flex flex-col'>
        <h2 className='text-xl font-bold mb-6'>Mis Proyectos</h2>

        {loading ? (
          <p className='text-sm text-gray-400'>Cargando...</p>
        ) : (
          <ul className='space-y-2 flex-grow overflow-y-auto'>
            {projects.map((project) => (
              <li
                key={project.id}
                onClick={() => setCurrentProject(project)}
                className='cursor-pointer p-2 hover:bg-gray-800 rounded transition-colors'
              >
                <span className='block font-medium'>{project.name}</span>
                {project.is_archived && (
                  <span className='text-xs bg-red-900 px-1 rounded'>
                    Archivado
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}

        <button
          onClick={() => setIsModalOpen(true)}
          className='mt-8 w-full bg-blue-600 p-2 rounded hover:bg-blue-700 transition-colors cursor-pointer'
        >
          + Nuevo Proyecto
        </button>
      </aside>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title='Crear Nuevo Proyecto'
      >
        <CreateProjectForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </>
  );
};
