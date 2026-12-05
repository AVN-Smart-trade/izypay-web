import { Mail } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { resetPasswordInit } from '../../api/account';
import { Button } from '../../components/ui/button';
import AuthShell, { AuthInput } from '../../components/layout/AuthShell';
import { Label } from '../../components/ui/label';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    try {
      setSubmitting(true);
      await resetPasswordInit(email.trim());
      toast.success('Password reset email sent (if the account exists).');
      navigate('/login');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to start password reset');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter the email on your account and we will send you a reset link."
      backTo="/login"
      backLabel="Back to login"
      footer={
        <>
          Remembered it?{' '}
          <Link to="/login" className="text-[#8ADAD4] hover:underline font-semibold">
            Log in
          </Link>
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email address</Label>
          <AuthInput icon={Mail}
              id="email"
              type="email"
              placeholder="tendai@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              />
        </div>

        <Button type="submit" className="w-full h-12 rounded-xl text-base bg-gradient-to-b from-[#3FA9A5] to-[#11656A] hover:from-[#4DB8B3] hover:to-[#15757A] shadow-[0_12px_30px_-10px_rgba(63,169,165,0.7)]" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send reset link'}
        </Button>
      </form>
    </AuthShell>
  );
}