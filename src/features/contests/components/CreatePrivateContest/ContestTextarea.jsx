export const ContestTextarea = ({
  id,
  name,
  label,
  value,
  onChange,
  rows = 4,
  required = false,
  placeholder = ""
}) => <div className="w-full mb-5">
    <label htmlFor={id} className="block text-sm font-medium text-zinc-300 mb-1.5">
      {" "}
      {label}{" "}
    </label>
    <textarea id={id} name={name || id} value={value} onChange={onChange} required={required} placeholder={placeholder} rows={rows} className="w-full p-2.5 bg-zinc-950 text-white rounded-md border border-orange-700/60 focus:outline-none focus:border-orange-600/80  transition-all duration-300 text-sm resize-y font-mono" />
  </div>;
