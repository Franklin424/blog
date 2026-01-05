// Assuming a Post interface is defined elsewhere or will be defined in a shared types module
// For now, we'll define a minimal Post interface to allow User to compile
interface Post {
  id: string; // Guid
  title: string;
  content: string;
  userId: string; // Guid
  // ... other properties from backend Post entity
}

export interface User {
    [key: string]: any;
  id: string; // from BaseEntity (Guid)
  addedDate: string; // from BaseEntity (DateTime)
  modifiedDate?: string | null; // from BaseEntity (DateTime?)
  isDeleted: boolean; // from BaseEntity
  deletedDate?: string | null; // from BaseEntity (DateTime?)
  nom: string;
  email: string;
  motDePasse: string; // Note: This will be the hashed password if stored in DB, or raw if before hashing.
  posts?: Post[] | null;
}

export interface CreateUserDTO {
  nom: string;
  email: string;
  motDePasse: string;
}

export interface UpdateUserDTO {
  id: string;
  nom: string;
  email: string;
  motDePasse?: string | null; // Optional for update
}