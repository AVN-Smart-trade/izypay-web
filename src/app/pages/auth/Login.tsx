import { Lock, UserRound } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
// import { login } from '../../api/auth'; // TODO(auth): restore with the login call below
import AuthShell, { AuthInput } from '../../components/layout/AuthShell';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';

const PORTALS = [
  { label: 'Customer', path: '/customer' },
  { label: 'Vendor', path: '/vendor' },
  { label: 'Agent', path: '/agent' },
  { label: 'Admin', path: '/admin' },
  { label: 'Government', path: '/government' },
];

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  // TODO(auth): temporary. While login is unwired there is no account to read a role from,
  // so the portal is chosen here. Remove this picker when the login call is restored.
  const [portal, setPortal] = useState(() => sessionStorage.getItem('demoPortal') || '/customer');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    try {
      setSubmitting(true);
      // TODO(auth): login is temporarily unwired from the backend. Restore this call to re-enable it:
      // await login({ username: username.trim(), password, rememberMe });
      sessionStorage.setItem('demoPortal', portal);
      toast.success('Login successful');
      navigate('/biometric');
    } catch (err: any) {
      toast.error(err?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Welcome to Usizo Nexus"
      footer={
        <>
          New to Usizo Nexus?{' '}
          <Link to="/register" className="text-[#8ADAD4] hover:underline font-semibold">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleLogin} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="username" className="text-base text-white">Sign in</Label>
          <AuthInput
            icon={UserRound}
            id="username"
            type="text"
            placeholder="Phone number or username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-base text-white">Password</Label>
          <AuthInput
            icon={Lock}
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>

        <fieldset className="space-y-2">
          <legend className="text-base font-medium text-white">Open portal</legend>
          <div className="grid grid-cols-3 gap-2 pt-2">
            {PORTALS.map((p) => (
              <button
                key={p.path}
                type="button"
                aria-pressed={portal === p.path}
                onClick={() => setPortal(p.path)}
                className={`h-10 rounded-xl text-sm font-medium border transition-colors ${
                  portal === p.path
                    ? 'bg-[#11656A] border-[#3FA9A5] text-white'
                    : 'bg-white/[0.06] border-white/10 text-white/70 hover:text-white hover:bg-white/[0.12]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="flex items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-2.5">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 accent-[#3FA9A5]"
            />
            <Label htmlFor="remember" className="text-sm font-medium text-white">
              Remember me
            </Label>
          </div>
          <Link to="/forgot-password" className="text-sm text-white/65 hover:text-white">
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="w-full h-12 rounded-xl text-base bg-gradient-to-b from-[#3FA9A5] to-[#11656A] hover:from-[#4DB8B3] hover:to-[#15757A] shadow-[0_12px_30px_-10px_rgba(63,169,165,0.7)]"
        >
          {submitting ? 'Signing in…' : 'Sign in'}
        </Button>
      </form>
    </AuthShell>
  );
}
