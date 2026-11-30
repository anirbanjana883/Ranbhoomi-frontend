import { useId } from 'react';
export const TextArea = ({
  id,
  name,
  label,
  value,
  onChange,
  rows = 4,
  required = false,
  placeholder = ""
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  return <div className="w-full mb-5">
    {label && <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-zinc-300">{label}</label>}
    <textarea id={inputId} name={name || id} value={value} onChange={onChange} required={required} placeholder={placeholder} rows={rows} className="w-full resize-y rounded-md border border-zinc-700 bg-zinc-950 p-3 font-mono text-sm text-zinc-200 placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none" />
  </div>;
};
