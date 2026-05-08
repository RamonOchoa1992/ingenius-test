import { supabase } from '@/lib/supabase';
import { ProjectFormData } from '@/schemas/projectSchema';

export const projectService = {
  async getMyProjects() {
    const { data, error } = await supabase
      .from('projects')
      .select(
        `
        *,
        project_members (
          user_id
        )
      `,
      )
      .order('created_at', { ascending: false });

    return { data, error };
  },
  
  async createProject(formData: ProjectFormData, userId: string) {
    const { data, error } = await supabase
      .from('projects')
      .insert([
        {
          name: formData.name,
          description: formData.description,
          owner_id: userId,
          is_archived: false,
        },
      ])
      .select()
      .single();

    return { data, error };
  },

  async getProjectDetails(projectId: string) {
    const { data, error } = await supabase
      .from('projects')
      .select(
        `
        *,
        tasks (*)
      `,
      )
      .eq('id', projectId)
      .single();

    return { data, error };
  },
};
