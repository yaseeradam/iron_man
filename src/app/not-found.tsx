import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] text-center container">
      <AlertTriangle className="w-24 h-24 text-primary mb-4" />
      <h1 className="text-6xl font-headline font-bold text-primary">404</h1>
      <h2 className="text-3xl font-headline font-semibold mt-4">Page Not Found</h2>
      <p className="mt-2 text-muted-foreground max-w-md">
        It seems you've taken a wrong turn in the multiverse. The page you're looking for doesn't exist in this timeline.
      </p>
      <Button asChild className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
        <Link href="/">Return to Home Base</Link>
      </Button>
    </div>
  );
}
