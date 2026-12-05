import { ArrowLeft, Home } from 'lucide-react';
import { Link } from 'react-router';
import { UsizoLogo, UsizoMark } from '../components/brand/Logo';
import { Button } from '../components/ui/button';

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-deep text-white flex flex-col p-6 sm:p-10">
      <Link to="/" aria-label="Usizo Nexus home" className="relative z-10 self-start">
        <UsizoLogo tone="light" size={15} />
      </Link>

      <UsizoMark
        tone="light"
        aria-hidden="true"
        className="absolute -right-20 top-1/2 -translate-y-1/2 h-[80%] w-auto opacity-[0.07]"
      />

      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-lg">
          <p className="font-display font-bold text-7xl sm:text-8xl text-brand-steel leading-none">404</p>
          <h1 className="mt-6 text-3xl sm:text-4xl font-semibold">We can't find that page</h1>
          <p className="mt-3 text-brand-steel text-lg">
            The link may be out of date, or the page may have moved.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/">
              <Button size="lg" className="gap-2 bg-white text-brand-teal hover:bg-white/90">
                <Home className="w-4 h-4" />
                Go to homepage
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white"
              onClick={() => window.history.back()}
            >
              <ArrowLeft className="w-4 h-4" />
              Go back
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
