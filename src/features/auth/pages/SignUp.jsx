import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { TextField, PasswordField, SubmitButton } from '../components/AuthFields';
import GoogleSignIn from '../components/GoogleSignIn';
import useAuthActions from '../hooks/useAuthActions';
export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {
    busy,
    error,
    authenticate,
    google
  } = useAuthActions();
  return <AuthLayout title="Start your journey" description="Create a free account and make your first step count.">
    <form onSubmit={event => {
      event.preventDefault();
      authenticate('signup', {
        name: name.trim(),
        email: email.trim(),
        password
      });
    }} className="space-y-4">
      <TextField id="name" label="Full name" autoComplete="name" required maxLength={100} value={name} onChange={event => setName(event.target.value)} disabled={busy} />
      <TextField id="email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" required value={email} onChange={event => setEmail(event.target.value)} disabled={busy} />
      <PasswordField autoComplete="new-password" required minLength={8} aria-describedby="password-help" value={password} onChange={event => setPassword(event.target.value)} disabled={busy} />
      <p id="password-help" className="text-xs text-zinc-400">Use at least 8 characters for your password.</p>
      {error && <p role="alert" className="rounded-md border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-300">{error}</p>}
      <SubmitButton busy={busy}>Create account</SubmitButton>
    </form>
    <GoogleSignIn onClick={google} busy={busy} />
    <p className="mt-6 text-center text-sm text-zinc-400">Already have an account? <Link to="/login" className="font-medium text-orange-300 hover:underline">Sign in</Link></p>
  </AuthLayout>;
}
