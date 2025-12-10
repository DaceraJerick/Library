import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { BookOpen, Library, QrCode, Users, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

// Floating orb component
const FloatingOrb = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <div 
    className={`absolute rounded-full blur-3xl opacity-30 animate-float ${className}`}
    style={{ animationDelay: `${delay}s` }}
  />
);

// Animated particle
const Particle = ({ style }: { style: React.CSSProperties }) => (
  <div 
    className="absolute w-1 h-1 bg-primary rounded-full animate-float opacity-40"
    style={style}
  />
);

export default function Index() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && !loading) {
      navigate('/dashboard');
    }
  }, [user, loading, navigate]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background orbs */}
      <FloatingOrb className="w-[600px] h-[600px] bg-glow-primary -top-40 -left-40" delay={0} />
      <FloatingOrb className="w-[500px] h-[500px] bg-glow-accent top-1/3 -right-40" delay={2} />
      <FloatingOrb className="w-[400px] h-[400px] bg-glow-tertiary bottom-0 left-1/3" delay={4} />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      {/* Gradient mesh background */}
      <div className="absolute inset-0 gradient-mesh" />

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <Particle 
          key={i}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        />
      ))}

      <header className="relative z-10 glass border-b border-border/30">
        <div className="container flex h-20 items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-primary rounded-xl blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
              <div className="relative p-2 bg-primary/20 rounded-xl border border-primary/30">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
            </div>
            <span className="font-heading text-2xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
              LibraryHub
            </span>
          </div>
          <Button asChild className="glow-primary hover-glow">
            <Link to="/auth">Get Started</Link>
          </Button>
        </div>
      </header>

      <main className="relative z-10">
        <section className="py-24 md:py-40 perspective-container">
          <div className="container text-center">
            {/* Floating badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-8 animate-fade-up">
              <Sparkles className="h-4 w-4 text-primary animate-pulse-glow" />
              <span className="text-sm font-medium text-muted-foreground">Next-Gen Library System</span>
            </div>
            
            <h1 
              className="font-heading text-5xl md:text-7xl lg:text-8xl font-extrabold mb-8 animate-fade-up"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="block text-foreground">Modern Library</span>
              <span className="block mt-2 bg-gradient-to-r from-primary via-accent to-glow-tertiary bg-clip-text text-transparent text-glow">
                Management System
              </span>
            </h1>
            
            <p 
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-fade-up"
              style={{ animationDelay: '0.2s' }}
            >
              Streamline your library operations with QR code scanning, real-time book tracking,
              and an intuitive interface designed for the future.
            </p>
            
            <div 
              className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
              style={{ animationDelay: '0.3s' }}
            >
              <Button size="lg" asChild className="text-lg px-8 py-6 glow-primary hover-glow group">
                <Link to="/auth" className="flex items-center gap-2">
                  Sign Up Free
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 glass hover-lift border-primary/30">
                <Link to="/auth">Sign In</Link>
              </Button>
            </div>

            {/* 3D Rotating element */}
            <div className="mt-20 relative h-40 flex items-center justify-center">
              <div className="absolute w-32 h-32 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 animate-float tilt-3d glass" />
              <div className="absolute w-24 h-24 rounded-xl bg-gradient-to-br from-accent/20 to-glow-tertiary/20 border border-accent/30 animate-float-delayed" style={{ animationDelay: '1s' }} />
              <div className="absolute w-16 h-16 rounded-lg bg-gradient-to-br from-glow-tertiary/20 to-primary/20 border border-glow-tertiary/30 animate-float" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        </section>

        <section className="py-24 container">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-4 text-glow">
            Key Features
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
            Experience the next generation of library management
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 perspective-container">
            {[
              {
                icon: QrCode,
                title: "QR Code Scanning",
                description: "Instantly borrow or return books by scanning QR codes.",
                delay: 0,
              },
              {
                icon: Library,
                title: "Book Catalog",
                description: "Browse the complete library with smart filters.",
                delay: 0.1,
              },
              {
                icon: Users,
                title: "Role-Based Access",
                description: "Separate views for students, teachers, and admins.",
                delay: 0.2,
              },
              {
                icon: BookOpen,
                title: "Real-Time Tracking",
                description: "See book availability updated instantly.",
                delay: 0.3,
              },
            ].map((feature, i) => (
              <div 
                key={i}
                className="group relative p-8 rounded-2xl glass hover-lift border border-border/30 animate-fade-up overflow-hidden"
                style={{ animationDelay: `${feature.delay}s` }}
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 text-primary mb-6 group-hover:glow-primary transition-shadow">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="relative z-10 glass border-t border-border/30 py-12">
        <div className="container text-center">
          <p className="text-muted-foreground">
            &copy; 2024 LibraryHub. Crafted with precision.
          </p>
        </div>
      </footer>
    </div>
  );
}
