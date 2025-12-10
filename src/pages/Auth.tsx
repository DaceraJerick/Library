import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { AuthForm } from '@/components/auth/AuthForm';
import { BookOpen } from 'lucide-react';

export default function Auth() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && !loading) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="mb-8 text-center relative z-10 animate-fade-up">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="relative">
            <div className="absolute inset-0 bg-primary rounded-xl blur-xl opacity-50" />
            <div className="relative p-3 bg-primary/20 rounded-xl border border-primary/30">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="font-heading text-4xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            LibraryHub
          </h1>
        </div>
        <p className="text-muted-foreground">Your digital library management system</p>
      </div>
      <div className="relative z-10 w-full">
        <AuthForm />
      </div>
    </div>
  );
}
