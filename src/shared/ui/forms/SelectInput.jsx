import { useId } from 'react';
export const SelectInput = ({
  id,
  name,
  label,
  value,
  onChange,
  children,
  required = false,
  disabled = false
}) => {
  const generatedId = useId();
  const inputId = id || generatedId;
  return <div className="w-full mb-5">
    {label && <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-zinc-300">{label}</label>}
    <select id={inputId} name={name || id} value={value} onChange={onChange} required={required} disabled={disabled} className="w-full cursor-pointer rounded-md border border-zinc-700 bg-zinc-950 p-2.5 text-sm text-zinc-100 focus:border-orange-500 focus:outline-none disabled:opacity-50">
      {children}
    </select>
  </div>;
};
