import { supabase } from '@/lib/supabase';
import { TaskFormData } from '@/schemas/taskSchema';
import { Task } from '@/store/useProjectStore';

export const taskService = {
  async getTasksByProject(projectId: string) {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('project_id', projectId)
      .order('created_at', { ascending: false });
    return { data, error };
  },

  async createTask(formData: TaskFormData, projectId: string) {
    const { data, error } = await supabase
      .from('tasks')
      .insert([{ ...formData, project_id: projectId }])
      .select()
      .single();
    return { data, error };
  },

  async updateTask(taskId: string, updates: Partial<Task>) {
    const { data, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', taskId)
      .select()
      .single();
    return { data, error };
  },

  async deleteTask(taskId: string) {
    const { error } = await supabase.from('tasks').delete().eq('id', taskId);
    return { error };
  },
};
