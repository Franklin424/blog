/**
 * Interface pour les réponses génériques du service, alignée avec ResponseDTO du backend.
 */
export interface ServiceResponse<T = undefined> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * DTOs alignés avec le backend C#
 */
export interface ResponseDTO<T = undefined> {
  isValid: boolean;
  message: string;
  data?: T; // For cases where data is returned directly in the ResponseDTO
}

export interface ListDataDTO<T> {
  items: T[];
  totalCount: number;
}

export interface InputType {
  label: string;
  value: number;
}

export type BadgeVariant = "outline" | "default" | "destructive" | "secondary" | null | undefined;