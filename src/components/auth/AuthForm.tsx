import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { AppRole } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Floating orb component
const FloatingOrb = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <div 
    className={`absolute rounded-full blur-3xl opacity-20 animate-float ${className}`}
    style={{ animationDelay: `${delay}s` }}
  />
);

export function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [role, setRole] = useState<'student' | 'teacher' | 'admin'>('student');

  // Validation errors
  const [errors, setErrors] = useState<{ email?: string; password?: string; username?: string }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password || password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (isSignUp && (!username || username.length < 2)) {
      newErrors.username = 'Username must be at least 2 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    const { error } = await signIn(email, password);
    setIsLoading(false);

    if (error) {
      toast({
        title: 'Sign in failed',
        description: error.message,
        variant: 'destructive',
      });
      return;
    }

    navigate('/dashboard');
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    const { error } = await signUp(email, password, username, role as AppRole);
    setIsLoading(false);

    if (error) {
      let message = error.message;
      if (message.includes('already registered')) {
        message = 'An account with this email already exists. Please sign in instead.';
      }
      toast({
        title: 'Sign up failed',
        description: message,
        variant: 'destructive',
      });
      return;
    }

    toast({
      title: 'Account created!',
      description: 'Welcome to LibraryHub!',
    });
    navigate('/dashboard');
  };

  const switchMode = () => {
    setIsSignUp(!isSignUp);
    setErrors({});
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Background effects */}
      <FloatingOrb className="w-[300px] h-[300px] bg-glow-primary -top-20 -left-20" delay={0} />
      <FloatingOrb className="w-[200px] h-[200px] bg-glow-accent -bottom-10 -right-10" delay={2} />
      
      <Card className="relative overflow-hidden animate-fade-up">
        {/* Gradient border effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
        
        <CardHeader className="text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-primary/30 mx-auto mb-4">
            <Sparkles className="h-3 w-3 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">
              {isSignUp ? 'Join the community' : 'Welcome back'}
            </span>
          </div>
          <CardTitle className="text-3xl font-heading bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </CardTitle>
          <CardDescription>
            {isSignUp ? 'Sign up to start borrowing books' : 'Access your library dashboard'}
          </CardDescription>
        </CardHeader>
        <CardContent className="relative">
          <form onSubmit={isSignUp ? handleSignUp : handleSignIn} className="space-y-5">
            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                  className="hover:border-primary/30"
                />
                {errors.username && <p className="text-sm text-destructive">{errors.username}</p>}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="hover:border-primary/30"
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder={isSignUp ? 'Create a password' : 'Enter your password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                className="hover:border-primary/30"
              />
              {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
            </div>

            {isSignUp && (
              <div className="space-y-3">
                <Label className="text-sm font-medium">I am a...</Label>
                <RadioGroup 
                  value={role} 
                  onValueChange={(v) => setRole(v as 'student' | 'teacher' | 'admin')} 
                  className="flex flex-wrap gap-3"
                >
                  {[
                    { value: 'student', label: 'Student' },
                    { value: 'teacher', label: 'Teacher' },
                    { value: 'admin', label: 'Admin' },
                  ].map((option) => (
                    <div 
                      key={option.value}
                      className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl border transition-all cursor-pointer ${
                        role === option.value 
                          ? 'border-primary/50 bg-primary/10 shadow-glow-sm' 
                          : 'border-border/50 hover:border-primary/30 hover:bg-card/80'
                      }`}
                    >
                      <RadioGroupItem value={option.value} id={`role-${option.value}`} />
                      <Label htmlFor={`role-${option.value}`} className="cursor-pointer font-normal">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            <Button type="submit" className="w-full h-12 text-base glow-primary hover-glow" disabled={isLoading}>
              {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {isSignUp ? 'Create Account' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={switchMode}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
