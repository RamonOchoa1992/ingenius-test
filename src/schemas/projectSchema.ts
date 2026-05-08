import * as yup from 'yup';

export const projectSchema = yup
  .object({
    name: yup
      .string()
      .required('El nombre del proyecto es obligatorio')
      .min(3, 'El nombre debe tener al menos 3 caracteres'),
    description: yup
      .string()
      .required('La descripción es obligatoria')
      .max(200, 'La descripción no puede exceder los 200 caracteres'),
  })
  .required();

export type ProjectFormData = yup.InferType<typeof projectSchema>;
