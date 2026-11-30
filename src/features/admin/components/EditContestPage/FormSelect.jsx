export const FormSelect = ({
  id,
  name,
  label,
  value,
  onChange,
  children,
  required = false
}) => <div className="w-full mb-5 sm:mb-0">
    <label htmlFor={id} className="block text-xs uppercase tracking-wide font-bold text-zinc-500 mb-2">
      {label}
    </label>
    <select id={id} name={name || id} value={value} onChange={onChange} required={required} className="w-full p-3 bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-md text-sm
                 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 
                 transition-colors appearance-none cursor-pointer" style={{
    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%2371717a' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
    backgroundPosition: `right .75rem center`,
    backgroundRepeat: `no-repeat`,
    backgroundSize: `1.5em 1.5em`,
    paddingRight: `2.5rem`
  }}>
      {children}
    </select>
  </div>;
