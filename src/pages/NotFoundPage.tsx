import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">
        <div className="text-8xl font-bold text-teal-500 mb-4">404</div>
        <h1 className="text-2xl font-bold text-navy-900 mb-4">Page not found</h1>
        <p className="text-slate-600 mb-8 leading-relaxed">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="outline"
            className="border-slate-200"
            asChild
          >
            <Link to="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back
            </Link>
          </Button>
          <Button
            className="bg-navy-900 hover:bg-navy-800 text-white"
            asChild
          >
            <Link to="/">
              <Home className="mr-2 h-4 w-4" />
              Homepage
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
