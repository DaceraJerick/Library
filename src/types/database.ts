export type AppRole = 'admin' | 'teacher' | 'student';

export type BookCategory = 
  | 'fiction'
  | 'non_fiction'
  | 'mystery_thriller'
  | 'science_fiction_fantasy'
  | 'romance'
  | 'historical_fiction'
  | 'biography_memoir'
  | 'self_help'
  | 'young_adult'
  | 'poetry_drama';

export const BOOK_CATEGORIES: { value: BookCategory; label: string }[] = [
  { value: 'fiction', label: 'Fiction' },
  { value: 'non_fiction', label: 'Non-Fiction' },
  { value: 'mystery_thriller', label: 'Mystery & Thriller' },
  { value: 'science_fiction_fantasy', label: 'Science Fiction & Fantasy' },
  { value: 'romance', label: 'Romance' },
  { value: 'historical_fiction', label: 'Historical Fiction' },
  { value: 'biography_memoir', label: 'Biography & Memoir' },
  { value: 'self_help', label: 'Self-Help & Personal Development' },
  { value: 'young_adult', label: 'Young Adult (YA)' },
  { value: 'poetry_drama', label: 'Poetry & Drama' },
];

export interface Profile {
  id: string;
  username: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: AppRole;
  created_at: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string | null;
  category: BookCategory;
  qr_code: string;
  created_at: string;
  updated_at: string;
}

export interface Borrowing {
  id: string;
  book_id: string;
  user_id: string;
  borrowed_at: string;
}

export interface BookWithBorrowing extends Book {
  borrowing: Borrowing | null;
  borrower_username?: string;
}