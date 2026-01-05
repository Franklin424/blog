import { z } from 'zod';

// Regex for special characters from FluentUtilities.cs: [!@#$%^&*()_+\-=[{\]}\\|;:'",<.>/?]
// Escaped for JavaScript regex literal:
const passwordSpecialCharRegex = /[!@#$%^&*()_+\-=[\]{};:'",<.>/?]/;

export const createUserSchema = z.object({
  nom: z.string()
    .min(1, { message: "Le nom est requis." })
    .max(50, { message: "Le nom ne doit pas dépasser 50 caractères." }),
  email: z.string()
    .min(1, { message: "L'adresse email est requise." })
    .email({ message: "L'adresse email doit être valide." }),
  motDePasse: z.string()
    .min(8, { message: "Le mot de passe doit contenir au moins 8 caractères." })
    .max(16, { message: "Le mot de passe ne doit pas dépasser 16 caractères." })
    .regex(/[A-Z]/, { message: "Le mot de passe doit contenir au moins une lettre majuscule." })
    .regex(/[a-z]/, { message: "Le mot de passe doit contenir au moins une lettre minuscule." })
    .regex(/[0-9]/, { message: "Le mot de passe doit contenir au moins un chiffre." })
    .regex(passwordSpecialCharRegex, { message: "Le mot de passe doit contenir au moins un caractère spécial." }),
});

export const updateUserSchema = z.object({
  id: z.string(),
  nom: z.string()
    .min(1, { message: "Le nom est requis." })
    .max(50, { message: "Le nom ne doit pas dépasser 50 caractères." }),
  email: z.string()
    .min(1, { message: "L'adresse email est requise." })
    .email({ message: "L'adresse email doit être valide." }),
  motDePasse: z.string()
    .min(8, { message: "Le mot de passe doit contenir au moins 8 caractères." })
    .max(16, { message: "Le mot de passe ne doit pas dépasser 16 caractères." })
    .regex(/[A-Z]/, { message: "Le mot de passe doit contenir au moins une lettre majuscule." })
    .regex(/[a-z]/, { message: "Le mot de passe doit contenir au moins une lettre minuscule." })
    .regex(/[0-9]/, { message: "Le mot de passe doit contenir au moins un chiffre." })
    .regex(passwordSpecialCharRegex, { message: "Le mot de passe doit contenir au moins un caractère spécial." })
    .optional() // motDePasse is optional for update
    .or(z.literal('')) // Allow empty string if optional
    .nullable(), // Allow null if optional
});

// Refine updateUserSchema for cases where password is provided
export const updateUserPasswordSchema = updateUserSchema.refine(
  (data) => {
    // If motDePasse is provided and not empty, it must meet complexity requirements
    if (data.motDePasse && data.motDePasse.length > 0) {
      const passwordResult = createUserSchema.shape.motDePasse.safeParse(data.motDePasse);
      return passwordResult.success;
    }
    return true; // If motDePasse is not provided or empty, it's valid
  },
  {
    message: "Le mot de passe ne respecte pas les exigences de complexité.",
    path: ['motDePasse'],
  }
);