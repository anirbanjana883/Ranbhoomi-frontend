export const FormInput = ({
  id,
  name,
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = ""
}) => <div className="w-full mb-5">
    <label htmlFor={id} className="block text-xs uppercase tracking-wide font-bold text-zinc-500 mb-2">
      {label}
    </label>
    <input type={type} id={id} name={name || id} value={value} onChange={onChange} required={required} placeholder={placeholder} className="w-full p-3 bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-md text-sm
                 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 
                 transition-colors placeholder:text-zinc-600" />
  </div>;
