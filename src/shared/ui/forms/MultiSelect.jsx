import { useState, useRef, useEffect, useId } from "react";
import { FaTimes } from "react-icons/fa";
export const MultiSelect = ({
  label,
  options,
  selected,
  onChange,
  placeholder,
  icon: Icon
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const inputId = useId();
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const filteredOptions = options.filter(opt => opt.toLowerCase().includes(searchTerm.toLowerCase()) && !selected.includes(opt));
  const handleSelect = option => {
    onChange([...selected, option]);
    setSearchTerm("");
    setIsOpen(false);
  };
  const handleRemove = option => {
    onChange(selected.filter(item => item !== option));
  };
  return <div className="w-full mb-5 relative" ref={dropdownRef}>
      <label htmlFor={inputId} className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-zinc-300">
        {Icon && <Icon size={10} />} {label}
      </label>
      
      <div className="min-h-[42px] p-1.5 bg-zinc-950 rounded-md border border-zinc-800 flex flex-wrap gap-2 items-center focus-within:border-orange-500 focus-within:ring-1 focus-within:ring-orange-500 transition-all cursor-text " onClick={() => setIsOpen(true)}>
        {selected.map(item => <span key={item} className="flex items-center gap-1.5 px-2 py-1 bg-zinc-800 border border-zinc-700 text-zinc-300 rounded-md text-xs font-medium capitalize select-none">
            {item.replace(/-/g, " ")}
            <button type="button" aria-label={`Remove ${item}`} onClick={e => {
          e.stopPropagation();
          handleRemove(item);
        }} className="text-zinc-500 hover:text-orange-400 transition-colors"><FaTimes size={10} /></button>
          </span>)}
        <input id={inputId} type="text" value={searchTerm} onFocus={() => setIsOpen(true)} onKeyDown={event => {
        if (event.key === 'Escape') setIsOpen(false);
      }} onChange={e => {
        setSearchTerm(e.target.value);
        setIsOpen(true);
      }} placeholder={selected.length === 0 ? placeholder : ""} className="flex-grow bg-transparent text-sm text-zinc-200 outline-none p-1 min-w-[120px] placeholder:text-zinc-600" />
      </div>

      {isOpen && <div className="absolute z-50 w-full mt-1 bg-zinc-900 border border-zinc-700 rounded-lg  max-h-56 overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-200 py-1">
          {filteredOptions.length > 0 ? filteredOptions.map(option => <div key={option} onClick={() => handleSelect(option)} className="px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white cursor-pointer transition-colors capitalize">
                {option.replace(/-/g, " ")}
              </div>) : <div className="px-3 py-3 text-xs text-zinc-500 italic text-center">No matching options found.</div>}
        </div>}
    </div>;
};
