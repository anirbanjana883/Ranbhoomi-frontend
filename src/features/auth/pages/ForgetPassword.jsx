import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import AuthLayout from '../components/AuthLayout';
import { TextField, PasswordField, SubmitButton } from '../components/AuthFields';
import API from '../../../api/axios';
import { toast } from 'react-hot-toast';
const titles = ['Reset your password', 'Check your inbox', 'Choose a new password'];
const descriptions = ['We’ll send you a verification code to get back into your account.', 'Enter the verification code sent to your email. The code expires in 5 minutes.', 'Set a strong password to secure your account.'];
export default function ForgetPassword() {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const submit = async event => {
    event.preventDefault();
    if (busy) return;
    if (step === 2 && password !== confirmation) {
      setError('Your passwords don’t match.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      if (step === 0) {
        await API.post('/auth/sendotp', {
          email: email.trim()
        }, {
          timeout: 15000
        });
        setStep(1);
      } else if (step === 1) {
        const {
          data
        } = await API.post('/auth/verifyotp', {
          email: email.trim(),
          otp
        }, {
          timeout: 15000
        });
        if (!data.resetToken) throw new Error('Verification did not return a reset token. Please request a new code.');
        setResetToken(data.resetToken);
        setStep(2);
      } else {
        await API.post('/auth/resetpassword', {
          email: email.trim(),
          password,
          resetToken
        }, {
          timeout: 15000
        });
        setResetToken('');
        toast.success('Password updated. Sign in with your new password.');
        navigate('/login', {
          replace: true
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Couldn’t complete this step. Please try again.');
    } finally {
      setBusy(false);
    }
  };
  return <AuthLayout title={titles[step]} description={descriptions[step]}>
    <div className="mb-6 flex gap-2" aria-label={`Step ${step + 1} of 3`}>{titles.map((title, index) => <span key={title} className={`h-1 flex-1 rounded-full ${index <= step ? 'bg-orange-500' : 'bg-zinc-700'}`} />)}</div>
    <form onSubmit={submit} className="space-y-4">
      {step === 0 && <TextField id="email" label="Email address" type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} disabled={busy} />}
      {step === 1 && <><p className="break-all text-sm text-zinc-300">{email}</p><TextField id="otp" label="Verification code" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={otp} onChange={event => setOtp(event.target.value.replace(/\D/g, ''))} disabled={busy} /><button type="button" onClick={() => {
          setStep(0);
          setError('');
          setOtp('');
        }} className="text-xs text-orange-300 hover:underline">Use a different email or request a new code</button></>}
      {step === 2 && <><PasswordField id="new-password" label="New password" autoComplete="new-password" minLength={8} required value={password} onChange={event => setPassword(event.target.value)} disabled={busy} /><PasswordField id="confirm-password" label="Confirm password" autoComplete="new-password" minLength={8} required value={confirmation} onChange={event => setConfirmation(event.target.value)} disabled={busy} /><p className="text-xs text-zinc-400">Use at least 8 characters.</p></>}
      {error && <p role="alert" className="rounded-md border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-300">{error}</p>}
      <SubmitButton busy={busy}>{['Send verification code', 'Verify code', 'Update password'][step]}</SubmitButton>
    </form>
    <Link to="/login" className="mt-6 flex items-center justify-center gap-2 text-sm text-zinc-400 hover:text-zinc-100"><FiArrowLeft />Back to sign in</Link>
  </AuthLayout>;
}
