import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { TextField, PasswordField, SubmitButton } from '../components/AuthFields';
import GoogleSignIn from '../components/GoogleSignIn';
import useAuthActions from '../hooks/useAuthActions';
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {
    busy,
    error,
    authenticate,
    google
  } = useAuthActions();
  return <AuthLayout title="Welcome back" description="Pick up where you left off. Your next challenge is waiting.">
    <form onSubmit={event => {
      event.preventDefault();
      authenticate('login', {
        email: email.trim(),
        password
      });
    }} className="space-y-4">
      <TextField id="email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" required value={email} onChange={event => setEmail(event.target.value)} disabled={busy} />
      <PasswordField autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} disabled={busy} />
      <div className="text-right"><Link to="/forget" className="text-xs text-orange-300 hover:underline">Forgot password?</Link></div>
      {error && <p role="alert" className="rounded-md border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-300">{error}</p>}
      <SubmitButton busy={busy}>Sign in</SubmitButton>
    </form>
    <GoogleSignIn onClick={google} busy={busy} />
    <p className="mt-6 text-center text-sm text-zinc-400">New here? <Link to="/signup" className="font-medium text-orange-300 hover:underline">Create an account</Link></p>
  </AuthLayout>;
}
