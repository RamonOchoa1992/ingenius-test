import * as yup from 'yup';

export const taskSchema = yup
  .object({
    name: yup
      .string()
      .required('El nombre de la tarea es obligatorio')
      .min(3, 'Mínimo 3 caracteres'),
    status: yup
      .string()
      .oneOf(['pending', 'in_progress', 'completed'])
      .default('pending'),
    priority: yup.string().oneOf(['low', 'medium', 'high']).default('medium'),
    assigned_to: yup.string().required('Debes asignar la tarea a un usuario'),
  })
  .required();

export type TaskFormData = yup.InferType<typeof taskSchema>;
