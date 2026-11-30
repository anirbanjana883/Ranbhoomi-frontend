import { FaCodeBranch, FaTimes, FaPlus } from "react-icons/fa";
export default function SignatureBuilder({
  cardStyle,
  TextInput,
  formData,
  handleSignatureChange,
  SelectInput,
  SIGNATURE_TYPES,
  handleParamChange,
  removeParameter,
  buttonDangerStyle,
  addParameter,
  buttonSecondaryStyle
}) {
  return <div className={`${cardStyle} border-orange-500/20 bg-zinc-900/80`}>
              <div className="flex items-center justify-between mb-6 border-b border-zinc-800/80 pb-3">
                <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-wide flex items-center gap-2"><FaCodeBranch className="text-orange-500" /> Engine Signature</h2>
                <span className="text-xs bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded border border-orange-500/20 font-bold uppercase tracking-wide">Auto-Compiler</span>
              </div>
              <p className="text-xs text-zinc-500 mb-5 max-w-2xl leading-relaxed">
                Define the function name and types. Our engine will instantly generate the compilation wrappers and starter code for C++, Java, and Python.
              </p>

              <div className="grid grid-cols-[1fr_1fr] gap-4 mb-6">
                <TextInput id="functionName" label="Function Name" value={formData.signature.functionName} onChange={e => handleSignatureChange("functionName", e.target.value)} required placeholder="e.g. twoSum" />
                <SelectInput id="returnType" label="Return Type" value={formData.signature.returnType} onChange={e => handleSignatureChange("returnType", e.target.value)} required>
                  {SIGNATURE_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                </SelectInput>
              </div>

              <div className="space-y-3 mb-6">
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-wide">Parameters ({formData.signature.parameters.length})</label>
                {formData.signature.parameters.map((param, index) => <div key={`param-${index}`} className="flex items-center gap-3 bg-zinc-950 p-2 rounded border border-zinc-800 ">
                    <div className="flex-grow">
                      <input type="text" value={param.name} onChange={e => handleParamChange(index, "name", e.target.value)} placeholder="Param Name (e.g. nums)" className="w-full bg-transparent text-sm text-zinc-200 outline-none px-2 font-mono placeholder:text-zinc-600" required />
                    </div>
                    <span className="text-zinc-600 font-mono">:</span>
                    <div className="flex-shrink-0 w-32">
                      <select value={param.type} onChange={e => handleParamChange(index, "type", e.target.value)} className="w-full bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs rounded p-1.5 focus:border-orange-500 outline-none font-mono cursor-pointer">
                        {SIGNATURE_TYPES.filter(t => t !== "void").map(type => <option key={type} value={type}>{type}</option>)}
                      </select>
                    </div>
                    <button type="button" onClick={() => removeParameter(index)} className={buttonDangerStyle}><FaTimes size={12} /></button>
                  </div>)}
              </div>

              <button type="button" onClick={addParameter} className={buttonSecondaryStyle + " w-full border-dashed border-zinc-700 bg-transparent hover:bg-zinc-800/50 hover:border-zinc-500"}>
                <FaPlus className="inline mr-1.5" /> Add Parameter
              </button>
            </div>;
}
