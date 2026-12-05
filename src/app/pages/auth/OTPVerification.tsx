import { useNavigate } from 'react-router';
import { Button } from '../../components/ui/button';
import AuthShell from '../../components/layout/AuthShell';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../../components/ui/input-otp';
import { Smartphone } from 'lucide-react';

export default function OTPVerification() {
  const navigate = useNavigate();

  const handleVerify = () => {
    // Navigate to biometric prompt
    navigate('/biometric');
  };

  return (
    <AuthShell
      title="Verify your phone"
      subtitle={
        <>
          Enter the 6-digit code we sent to{' '}
          <span className="font-semibold text-white">+263 77 123 4567</span>.
        </>
      }
      onBack={() => navigate(-1)}
      backLabel="Back"
    >
      <div className="flex flex-col items-start gap-6">
        <div className="flex items-center gap-3 text-sm text-white/65">
          <Smartphone className="w-4 h-4 text-[#8ADAD4]" />
          The code expires in 10 minutes.
        </div>

        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} className="h-12 w-12 text-lg" />
            <InputOTPSlot index={1} className="h-12 w-12 text-lg" />
            <InputOTPSlot index={2} className="h-12 w-12 text-lg" />
            <InputOTPSlot index={3} className="h-12 w-12 text-lg" />
            <InputOTPSlot index={4} className="h-12 w-12 text-lg" />
            <InputOTPSlot index={5} className="h-12 w-12 text-lg" />
          </InputOTPGroup>
        </InputOTP>

        <Button onClick={handleVerify} className="w-full h-12 rounded-xl text-base bg-gradient-to-b from-[#3FA9A5] to-[#11656A] hover:from-[#4DB8B3] hover:to-[#15757A] shadow-[0_12px_30px_-10px_rgba(63,169,165,0.7)]">
          Verify and continue
        </Button>

        <button className="text-sm text-white/65 hover:text-white">
          Didn't get a code? <span className="text-[#8ADAD4] font-semibold">Send it again</span>
        </button>
      </div>
    </AuthShell>
  );
}