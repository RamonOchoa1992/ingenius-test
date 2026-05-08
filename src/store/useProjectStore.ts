import { create } from 'zustand';

// 1. Interfaz de Tareas basada en los requerimientos del test
export interface Task {
  id: string;
  project_id: string;
  name: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  assigned_to: string;
  created_at: string;
}

interface Project {
  id: string;
  name: string;
  description: string;
  is_archived: boolean;
  owner_id: string;
  created_at: string;
}

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  tasks: Task[]; // Estado global de las tareas del proyecto actual
  loading: boolean;

  // Acciones de Proyectos
  setProjects: (projects: Project[]) => void;
  setCurrentProject: (project: Project | null) => void;
  setLoading: (loading: boolean) => void;
  addProject: (project: Project) => void;

  // Acciones de Tareas
  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  updateTaskInStore: (taskId: string, updates: Partial<Task>) => void;
  removeTaskFromStore: (taskId: string) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  currentProject: null,
  tasks: [],
  loading: false,

  // Lógica de Proyectos
  setProjects: (projects) => set({ projects }),

  setCurrentProject: (project) =>
    set({
      currentProject: project,
      tasks: [],
    }),

  setLoading: (loading) => set({ loading }),

  addProject: (project) =>
    set((state) => ({
      projects: [project, ...state.projects],
    })),

  // Lógica de Tareas
  setTasks: (tasks) => set({ tasks }),

  addTask: (task) =>
    set((state) => ({
      tasks: [task, ...state.tasks],
    })),

  updateTaskInStore: (taskId, updates) =>
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId ? { ...t, ...updates } : t,
      ),
    })),

  removeTaskFromStore: (taskId) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== taskId),
    })),
}));
