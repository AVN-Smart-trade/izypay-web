import { Briefcase, Lock, Mail, MapPin, Phone, Store, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { register } from '../../api/account';
import { Button } from '../../components/ui/button';
import AuthShell, { AuthInput } from '../../components/layout/AuthShell';
import { Label } from '../../components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '../../components/ui/tabs';

export default function Register() {
  const navigate = useNavigate();
  const [userType, setUserType] = useState<'customer' | 'vendor' | 'agent'>('customer');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    const trimmedName = fullName.trim();
    const parts = trimmedName.split(/\s+/).filter(Boolean);
    const firstName = parts[0] ?? '';
    const lastName = parts.slice(1).join(' ') || '';

    try {
      setSubmitting(true);
      await register({
        login: login.trim(),
        firstName,
        lastName,
        email: email.trim(),
        imageUrl: null,
        langKey: 'en',
        userType,   // tells the backend which role to assign (customer/vendor/agent)
        password,
      });
      toast.success('Registration successful. Check your email to activate your account.');
      navigate('/login');
    } catch (err: any) {
      toast.error(err?.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      photo="marketVendor"
      wide
      title="Create your account"
      subtitle="Choose how you will use Usizo Nexus. You can add another role later."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-[#8ADAD4] hover:underline font-semibold">
            Log in
          </Link>
        </>
      }
    >
      <Tabs value={userType} onValueChange={(v) => setUserType(v as any)} className="mb-6">
        <TabsList className="grid w-full grid-cols-3 h-12 rounded-xl bg-white/[0.08] p-1">
          <TabsTrigger value="customer" className="gap-2 rounded-lg text-white/70 data-[state=active]:bg-[#11656A] data-[state=active]:text-white dark:data-[state=active]:bg-[#11656A] dark:data-[state=active]:text-white">
            <User className="w-4 h-4" />
            Customer
          </TabsTrigger>
          <TabsTrigger value="vendor" className="gap-2 rounded-lg text-white/70 data-[state=active]:bg-[#11656A] data-[state=active]:text-white dark:data-[state=active]:bg-[#11656A] dark:data-[state=active]:text-white">
            <Store className="w-4 h-4" />
            Vendor
          </TabsTrigger>
          <TabsTrigger value="agent" className="gap-2 rounded-lg text-white/70 data-[state=active]:bg-[#11656A] data-[state=active]:text-white dark:data-[state=active]:bg-[#11656A] dark:data-[state=active]:text-white">
            <Briefcase className="w-4 h-4" />
            Agent
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <form onSubmit={handleRegister} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full name</Label>
          <AuthInput
            icon={User}
            id="fullName"
            placeholder="Tendai Moyo"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            autoComplete="name"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="login">Phone or username</Label>
            <AuthInput
              icon={Phone}
              id="login"
              type="text"
              placeholder="+263 77 123 4567"
              required
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              autoComplete="username"
              />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Email address</Label>
            <AuthInput
              icon={Mail}
              id="email"
              type="email"
              placeholder="tendai@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              />
          </div>
        </div>

        {userType === 'vendor' && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="businessName">Business name</Label>
              <AuthInput icon={Store} id="businessName" placeholder="Mbare Fresh Produce" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="location">Location</Label>
              <AuthInput icon={MapPin} id="location" placeholder="Mbare, Harare" required />
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <AuthInput
              icon={Lock}
              id="password"
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword">Confirm password</Label>
            <AuthInput
              icon={Lock}
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              />
          </div>
        </div>

        <div className="flex items-start gap-2 pt-1">
          <input type="checkbox" id="terms" className="mt-1 w-4 h-4 accent-[#3FA9A5]" required />
          <Label htmlFor="terms" className="text-sm font-normal text-white/65">
            I agree to the Terms of Service and Privacy Policy
          </Label>
        </div>

        <Button type="submit" className="w-full h-12 rounded-xl text-base bg-gradient-to-b from-[#3FA9A5] to-[#11656A] hover:from-[#4DB8B3] hover:to-[#15757A] shadow-[0_12px_30px_-10px_rgba(63,169,165,0.7)]" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
    </AuthShell>
  );
}