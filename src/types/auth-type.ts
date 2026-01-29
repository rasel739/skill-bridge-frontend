export interface AppUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: 'STUDENT' | 'TUTOR' | 'ADMIN';
  banned: boolean;
  createdAt?: string;
  updatedAt?: string;
}
