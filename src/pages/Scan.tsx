import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useBooks } from '@/hooks/useBooks';
import { Layout } from '@/components/layout/Layout';
import { QRScanner } from '@/components/scanner/QRScanner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { QrCode, BookOpen, RotateCcw } from 'lucide-react';

export default function Scan() {
  const { user } = useAuth();
  const { books, borrowBook, returnBook } = useBooks();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastAction, setLastAction] = useState<{ type: 'borrow' | 'return'; bookTitle: string } | null>(null);

  const handleScan = async (qrCode: string) => {
    setIsProcessing(true);
    
    const book = books.find(b => b.qr_code === qrCode);
    
    if (!book) {
      toast({
        title: 'Book not found',
        description: 'This QR code does not match any book in the system.',
        variant: 'destructive',
      });
      setIsProcessing(false);
      return;
    }

    if (!book.borrowing) {
      // Book is available - borrow it
      if (user) {
        borrowBook({ bookId: book.id, userId: user.id });
        setLastAction({ type: 'borrow', bookTitle: book.title });
      }
    } else if (book.borrowing.user_id === user?.id) {
      // Book is borrowed by current user - return it
      returnBook(book.id);
      setLastAction({ type: 'return', bookTitle: book.title });
    } else {
      // Book is borrowed by someone else
      toast({
        title: 'Book unavailable',
        description: `This book is currently borrowed by ${book.borrower_username}.`,
        variant: 'destructive',
      });
    }

    setIsProcessing(false);
  };

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">QR Code Scanner</h1>
          <p className="text-muted-foreground">Scan a book's QR code to borrow or return it</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="h-5 w-5" />
              Scan a Book
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6">
            <p className="text-sm text-muted-foreground text-center">
              Point your camera at a book's QR code, or upload an image of the QR code.
              <br />
              The system will automatically borrow or return the book based on its status.
            </p>
            
            <QRScanner onScan={handleScan} isProcessing={isProcessing} />

            <div className="grid gap-4 w-full sm:grid-cols-2">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                <BookOpen className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Borrow</p>
                  <p className="text-xs text-muted-foreground">
                    If the book is available, scanning will borrow it for you.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                <RotateCcw className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Return</p>
                  <p className="text-xs text-muted-foreground">
                    If you borrowed the book, scanning will return it.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {lastAction && (
          <Card className="border-success bg-success/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                {lastAction.type === 'borrow' ? (
                  <BookOpen className="h-5 w-5 text-success" />
                ) : (
                  <RotateCcw className="h-5 w-5 text-success" />
                )}
                <div>
                  <p className="font-medium">
                    {lastAction.type === 'borrow' ? 'Book Borrowed!' : 'Book Returned!'}
                  </p>
                  <p className="text-sm text-muted-foreground">{lastAction.bookTitle}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}