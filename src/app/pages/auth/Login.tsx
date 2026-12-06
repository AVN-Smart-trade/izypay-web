import { Lock, UserRound } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { login } from '../../api/auth';
import { useAuth } from '../../context/AuthContext';
import { startDemo } from '../../demo/demoSession';
import { DEMO_USERS, findDemoUser, type DemoUser } from '../../demo/demoUsers';
import { portalFor } from '../../lib/roles';
import AuthShell, { AuthInput } from '../../components/layout/AuthShell';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const { refreshUser } = useAuth();

  /** Demo accounts sign in locally: no request is made to any server. */
  const signInAsDemo = async (user: DemoUser) => {
    startDemo(user.login);
    await refreshUser();
    toast.success(`Signed in as ${user.label} (demo)`);
    navigate(portalFor(user.authorities));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    try {
      setSubmitting(true);
      const demo = findDemoUser(username, password);
      if (demo) {
        await signInAsDemo(demo);
        return;
      }
      await login({ username: username.trim(), password, rememberMe });
      const account = await refreshUser();
      if (!account) throw new Error('Signed in, but your account could not be loaded. Please try again.');
      toast.success('Login successful');
      navigate('/biometric');
    } catch (err: any) {
      toast.error(err?.status === 401 ? 'Incorrect username or password' : err?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      photo="shopkeeper"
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

        <div className="space-y-2.5 border-t border-dashed border-black/10 pt-5">
          <p className="text-sm font-semibold text-foreground">Try a demo account</p>
          <p className="text-xs text-foreground/60">No sign-up and no server needed. Pick a role to explore its portal.</p>
          <div className="grid grid-cols-2 gap-2">
            {DEMO_USERS.map((u) => (
              <button
                key={u.login}
                type="button"
                onClick={() => void signInAsDemo(u)}
                className="flex items-center gap-2.5 rounded-xl border border-black/10 bg-white/80 p-2 text-left transition-colors hover:border-[#11656A]/50 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11656A]/40"
              >
                <img src={u.imageUrl ?? ''} alt="" className="h-9 w-9 flex-shrink-0 rounded-full bg-black/5 object-cover" referrerPolicy="no-referrer" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-foreground">{u.label}</span>
                  <span className="block truncate text-[11px] text-foreground/60">{u.blurb}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="text-[11px] text-foreground/45">Role images are crops of Zimbabwean market and Harare photos (credits in /images/avatars/CREDITS.md).</p>
        </div>
      </form>
    </AuthShell>
  );
}
