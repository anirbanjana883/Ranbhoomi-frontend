export const ContestInput = ({
  id,
  name,
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = ""
}) => <div className="w-full mb-5">
    <label htmlFor={id} className="block text-sm font-medium text-zinc-300 mb-1.5">
      {" "}
      {label}{" "}
    </label>
    <input type={type} id={id} name={name || id} value={value} onChange={onChange} required={required} placeholder={placeholder} className={`w-full p-2.5 bg-zinc-950 text-white rounded-md border border-orange-700/60 focus:outline-none focus:border-orange-600/80  transition-all duration-300 text-sm ${type === "date" ? "text-zinc-300" : ""}`} />
  </div>;
