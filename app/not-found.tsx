import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center space-y-6">
      <div className="space-y-2">
        <h1 className="text-8xl font-display font-bold text-emerald-900 leading-none">404</h1>
        <h2 className="text-2xl font-semibold text-emerald-100">Page Not Found</h2>
      </div>
      <p className="text-text-muted max-w-md mx-auto">
        The page or calculation tool you are looking for doesn't exist or has been moved.
      </p>
      <div className="pt-4">
        <Link href="/">
          <Button size="lg" className="px-8">
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
