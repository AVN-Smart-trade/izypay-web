import { useNavigate } from 'react-router';
import { Button } from '../../components/ui/button';
import AuthShell from '../../components/layout/AuthShell';
import { Fingerprint, Shield, CheckCircle2 } from 'lucide-react';
import { getAccount } from '../../api/account';
import { useState } from 'react';
import { toast } from 'sonner';

function getDashboardByRole(authorities: string[]): string {
  if (authorities.includes('ROLE_ADMIN')) return '/admin';
  if (authorities.includes('ROLE_VENDOR')) return '/vendor';
  if (authorities.includes('ROLE_AGENT')) return '/agent';
  if (authorities.includes('ROLE_GOV')) return '/government';
  // default: customer / ROLE_USER
  return '/customer';
}

export default function BiometricPrompt() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const redirectToDashboard = async () => {
    try {
      setLoading(true);
      const account = await getAccount();
      const authorities: string[] = Array.isArray(account.authorities)
        ? account.authorities
        : [];
      const dashboard = getDashboardByRole(authorities);
      navigate(dashboard);
    } catch {
      // TODO(auth): login is temporarily unwired, so there is no session to look up.
      // Go to the portal picked on the login screen. Restore the redirect to re-enable it:
      // toast.error('Session error. Please log in again.');
      // navigate('/login');
      const allowed = ['/customer', '/vendor', '/agent', '/admin', '/government'];
      const picked = sessionStorage.getItem('demoPortal') ?? '';
      navigate(allowed.includes(picked) ? picked : '/customer');
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricVerify = () => {
    setTimeout(() => {
      redirectToDashboard();
    }, 1000);
  };

  return (
    <AuthShell
      title="Turn on SentryID"
      subtitle="Use your fingerprint or face to log in and approve payments."
      backTo="/login"
      backLabel="Back to login"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Fingerprint className="w-8 h-8 text-[#8ADAD4]" />
          <span className="absolute inset-0 rounded-2xl ring-2 ring-primary/30 motion-safe:animate-ping" />
        </div>
        <p className="text-sm text-white/65">
          SentryID is Zimbabwe's digital identity verification system.
        </p>
      </div>

      <ul className="space-y-3 mb-8">
        <li className="flex items-start gap-3 p-4 bg-white/[0.07] rounded-lg">
          <Shield className="w-5 h-5 text-[#8ADAD4] mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold mb-0.5">Stays on your device</h4>
            <p className="text-sm text-white/65">
              Your biometric data is encrypted and stored locally. It is never uploaded.
            </p>
          </div>
        </li>

        <li className="flex items-start gap-3 p-4 bg-white/[0.07] rounded-lg">
          <CheckCircle2 className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-semibold mb-0.5">Set up once</h4>
            <p className="text-sm text-white/65">
              After this, logging in takes a single touch or glance.
            </p>
          </div>
        </li>
      </ul>

      <Button onClick={handleBiometricVerify} className="w-full h-12 rounded-xl text-base bg-gradient-to-b from-[#3FA9A5] to-[#11656A] hover:from-[#4DB8B3] hover:to-[#15757A] shadow-[0_12px_30px_-10px_rgba(63,169,165,0.7)]" disabled={loading}>
        {loading ? 'Opening your dashboard…' : 'Turn on SentryID'}
      </Button>

      <button
        onClick={redirectToDashboard}
        disabled={loading}
        className="w-full text-sm text-white/65 hover:text-white mt-4 disabled:opacity-50"
      >
        Skip for now
      </button>
    </AuthShell>
  );
}