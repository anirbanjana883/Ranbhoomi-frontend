import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';
const inputClass = 'w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none disabled:opacity-60';
export function TextField({
  label,
  id,
  ...props
}) {
  return <div><label htmlFor={id} className="mb-1.5 block text-sm text-zinc-300">{label}</label><input id={id} className={inputClass} {...props} /></div>;
}
export function PasswordField({
  label = 'Password',
  id = 'password',
  ...props
}) {
  const [visible, setVisible] = useState(false);
  return <div><label htmlFor={id} className="mb-1.5 block text-sm text-zinc-300">{label}</label><div className="relative"><input id={id} type={visible ? 'text' : 'password'} className={`${inputClass} pr-11`} {...props} /><button type="button" aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`} aria-pressed={visible} onClick={() => setVisible(value => !value)} className="absolute right-3 top-3 text-zinc-400 hover:text-zinc-100">{visible ? <FiEyeOff size={18} /> : <FiEye size={18} />}</button></div></div>;
}
export function SubmitButton({
  busy,
  children
}) {
  return <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-md bg-orange-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-orange-400 disabled:opacity-60">{busy && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-950/30 border-t-zinc-950" />}{busy ? 'Please wait…' : children}</button>;
}
