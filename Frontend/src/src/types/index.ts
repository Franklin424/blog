import { Icons } from "@/src/components/ui/utilities/icons";

export interface NavItem {
  title: string;
  url: string;
  disabled?: boolean;
  external?: boolean;
  shortcut?: [string, string];
  icon?: keyof typeof Icons;
  label?: string;
  description?: string;
  isActive?: boolean;
  items?: NavItem[];
}

export interface NavItemWithChildren extends NavItem {
  items: NavItemWithChildren[];
}

export interface NavItemWithOptionalChildren extends NavItem {
  items?: NavItemWithChildren[];
}

export interface FooterItem {
  title: string;
  items: {
    title: string;
    href: string;
    external?: boolean;
  }[];
}

export type MainNavItem = NavItemWithOptionalChildren;

export type SidebarNavItem = NavItemWithChildren;

export interface ResponseDTO<T> {
    isValid: boolean;
    message: string;
    data?: T;
}

export interface RecuResponseData {
    recu: string; // Les octets du fichier encodés en base64 (string)
    recuName: string; // Le nom du fichier, ex: "Nom_Prenom_Motif_Recu.pdf"
}

export interface ServiceResponse<T> {
    success: boolean;
    error?: string;
    message?: string; // Ajout du message pour le succès
    data?: T; // Ajout de la data pour les réponses réussies qui ont un payload
}