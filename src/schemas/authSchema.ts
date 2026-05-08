import * as yup from 'yup';

// Estándar Internacional de Seguridad (NIST/OWASP)
const passwordRules =
  /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+={}\[\]|\\:;"'<>,.?/-]).{8,}$/;

// 1. Esquema para LOGIN
export const loginSchema = yup
  .object({
    email: yup
      .string()
      .email('Introduce un correo electrónico válido')
      .required('El correo es obligatorio'),
    password: yup.string().required('La contraseña es obligatoria'),
  })
  .required();

// 2. Esquema para REGISTRO (Incluye confirmación y reglas fuertes)
export const registerSchema = yup
  .object({
    email: yup
      .string()
      .email('Correo electrónico inválido')
      .required('El correo es obligatorio'),
    password: yup
      .string()
      .min(8, 'Mínimo 8 caracteres')
      .matches(
        passwordRules,
        'Debe incluir mayúscula, minúscula, número y símbolo',
      )
      .required('La contraseña es obligatoria'),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('password')], 'Las contraseñas no coinciden')
      .required('Debes confirmar tu contraseña'),
  })
  .required();

// Tipado para TypeScript
export type LoginFormData = yup.InferType<typeof loginSchema>;
export type RegisterFormData = yup.InferType<typeof registerSchema>;
