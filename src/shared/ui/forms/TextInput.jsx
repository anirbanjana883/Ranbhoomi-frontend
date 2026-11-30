import { useId } from 'react';
export const TextInput = ({
  id,
  name,
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = "",
  min,
  step
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  return <div className="w-full mb-5">
    {label && <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-zinc-300">{label}</label>}
    <input type={type} id={inputId} name={name || id} value={value} onChange={onChange} required={required} placeholder={placeholder} min={min} step={step} className="w-full rounded-md border border-zinc-700 bg-zinc-950 p-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none" />
  </div>;
};
