import { z } from "zod";

const email = z
  .string({ error: "El correo es obligatorio" })
  .trim()
  .toLowerCase()
  .min(1, "El correo es obligatorio")
  .max(254, "El correo es demasiado largo")
  .pipe(z.email("Ingresa un correo válido"));

export const loginSchema = z.object({
  email,
  password: z
    .string({ error: "La contraseña es obligatoria" })
    .min(1, "La contraseña es obligatoria")
    .max(200, "La contraseña es demasiado larga"),
});

export const registerSchema = z
  .object({
    name: z
      .string({ error: "El nombre es obligatorio" })
      .trim()
      .min(2, "El nombre debe tener al menos 2 caracteres")
      .max(80, "El nombre es demasiado largo"),
    email,
    password: z
      .string({ error: "La contraseña es obligatoria" })
      .min(8, "La contraseña debe tener al menos 8 caracteres")
      .max(72, "La contraseña no puede superar 72 caracteres")
      .regex(/[A-Za-z]/, "La contraseña debe incluir al menos una letra")
      .regex(/[0-9]/, "La contraseña debe incluir al menos un número"),
    confirmPassword: z.string({ error: "Confirma tu contraseña" }),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Las contraseñas no coinciden",
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

export type FieldErrors = Record<string, string[] | undefined>;
