import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Book, BookWithBorrowing, BookCategory } from '@/types/database';
import { useToast } from '@/hooks/use-toast';

export function useBooks() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const booksQuery = useQuery({
    queryKey: ['books'],
    queryFn: async (): Promise<BookWithBorrowing[]> => {
      const { data: books, error: booksError } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false });

      if (booksError) throw booksError;

      const { data: borrowings, error: borrowingsError } = await supabase
        .from('borrowings')
        .select('*');

      if (borrowingsError) throw borrowingsError;

      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('id, username');

      if (profilesError) throw profilesError;

      const profileMap = new Map(profiles?.map(p => [p.id, p.username]) ?? []);
      const borrowingMap = new Map(borrowings?.map(b => [b.book_id, b]) ?? []);

      return (books ?? []).map(book => {
        const borrowing = borrowingMap.get(book.id) ?? null;
        return {
          ...book,
          category: book.category as BookCategory,
          borrowing,
          borrower_username: borrowing ? profileMap.get(borrowing.user_id) ?? undefined : undefined,
        };
      });
    },
  });

  const createBookMutation = useMutation({
    mutationFn: async (book: Omit<Book, 'id' | 'created_at' | 'updated_at'>) => {
      const { data, error } = await supabase
        .from('books')
        .insert(book)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      toast({ title: 'Book created successfully' });
    },
    onError: (error: Error) => {
      toast({ title: 'Error creating book', description: error.message, variant: 'destructive' });
    },
  });

  const updateBookMutation = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Book> & { id: string }) => {
      const { data, error } = await supabase
        .from('books')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      toast({ title: 'Book updated successfully' });
    },
    onError: (error: Error) => {
      toast({ title: 'Error updating book', description: error.message, variant: 'destructive' });
    },
  });

  const deleteBookMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      toast({ title: 'Book deleted successfully' });
    },
    onError: (error: Error) => {
      toast({ title: 'Error deleting book', description: error.message, variant: 'destructive' });
    },
  });

  const borrowBookMutation = useMutation({
    mutationFn: async ({ bookId, userId }: { bookId: string; userId: string }) => {
      const { data, error } = await supabase
        .from('borrowings')
        .insert({ book_id: bookId, user_id: userId })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      toast({ title: 'Book borrowed successfully' });
    },
    onError: (error: Error) => {
      toast({ title: 'Error borrowing book', description: error.message, variant: 'destructive' });
    },
  });

  const returnBookMutation = useMutation({
    mutationFn: async (bookId: string) => {
      const { error } = await supabase
        .from('borrowings')
        .delete()
        .eq('book_id', bookId);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['books'] });
      toast({ title: 'Book returned successfully' });
    },
    onError: (error: Error) => {
      toast({ title: 'Error returning book', description: error.message, variant: 'destructive' });
    },
  });

  return {
    books: booksQuery.data ?? [],
    isLoading: booksQuery.isLoading,
    error: booksQuery.error,
    createBook: createBookMutation.mutate,
    updateBook: updateBookMutation.mutate,
    deleteBook: deleteBookMutation.mutate,
    borrowBook: borrowBookMutation.mutate,
    returnBook: returnBookMutation.mutate,
    isCreating: createBookMutation.isPending,
    isUpdating: updateBookMutation.isPending,
    isDeleting: deleteBookMutation.isPending,
    isBorrowing: borrowBookMutation.isPending,
    isReturning: returnBookMutation.isPending,
  };
}