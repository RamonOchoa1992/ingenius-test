export type Priority = 'baja' | 'media' | 'alta';
export type Status = 'pendiente' | 'en progreso' | 'completada';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  is_archived: boolean;
  owner_id: string;
  created_at: string;
}

export interface Task {
  id: string;
  project_id: string;
  name: string;
  status: Status;
  priority: Priority;
  assigned_to: string | null;
  created_at: string;
}

export interface ProjectMember {
  project_id: string;
  user_id: string;
}
