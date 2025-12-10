import { useState } from 'react';
import { BookWithBorrowing, BOOK_CATEGORIES } from '@/types/database';
import { useAuth } from '@/hooks/useAuth';
import { useBooks } from '@/hooks/useBooks';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, BookOpen, RotateCcw, Loader2 } from 'lucide-react';
import { QRCodeDisplay } from './QRCodeDisplay';

interface BookCardProps {
  book: BookWithBorrowing;
}

export function BookCard({ book }: BookCardProps) {
  const { user } = useAuth();
  const { borrowBook, returnBook, isBorrowing, isReturning } = useBooks();
  const [showQR, setShowQR] = useState(false);

  const isAvailable = !book.borrowing;
  const isBorrowedByMe = book.borrowing?.user_id === user?.id;
  const categoryLabel = BOOK_CATEGORIES.find(c => c.value === book.category)?.label ?? book.category;

  const handleBorrow = () => {
    if (user) {
      borrowBook({ bookId: book.id, userId: user.id });
    }
  };

  const handleReturn = () => {
    returnBook(book.id);
  };

  return (
    <Card className="flex flex-col h-full animate-fade-in">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg line-clamp-2">{book.title}</CardTitle>
          <Badge variant={isAvailable ? 'default' : 'secondary'} className="shrink-0">
            {isAvailable ? 'Available' : 'Borrowed'}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground">{book.author}</p>
      </CardHeader>
      
      <CardContent className="flex-1 space-y-3">
        <Badge variant="outline" className="text-xs">
          {categoryLabel}
        </Badge>
        
        {book.description && (
          <p className="text-sm text-muted-foreground line-clamp-3">{book.description}</p>
        )}

        {!isAvailable && book.borrower_username && !isBorrowedByMe && (
          <p className="text-sm text-muted-foreground">
            Borrowed by <span className="font-medium text-foreground">{book.borrower_username}</span>
          </p>
        )}

        {showQR && (
          <div className="pt-2">
            <QRCodeDisplay value={book.qr_code} size={120} />
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2 pt-4 border-t">
        {isAvailable ? (
          <Button size="sm" onClick={handleBorrow} disabled={isBorrowing} className="flex-1">
            {isBorrowing ? <Loader2 className="h-4 w-4 animate-spin" /> : <BookOpen className="h-4 w-4 mr-1" />}
            Borrow
          </Button>
        ) : isBorrowedByMe ? (
          <Button size="sm" variant="secondary" onClick={handleReturn} disabled={isReturning} className="flex-1">
            {isReturning ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCcw className="h-4 w-4 mr-1" />}
            Return
          </Button>
        ) : (
          <Button size="sm" variant="secondary" disabled className="flex-1">
            Unavailable
          </Button>
        )}
        
        <Button
          size="sm"
          variant="outline"
          onClick={() => setShowQR(!showQR)}
        >
          {showQR ? 'Hide QR' : 'Show QR'}
        </Button>

        <QRCodeDisplay value={book.qr_code} size={200} downloadable fileName={`${book.title}-qr`}>
          <Button size="sm" variant="ghost">
            <Download className="h-4 w-4" />
          </Button>
        </QRCodeDisplay>
      </CardFooter>
    </Card>
  );
}