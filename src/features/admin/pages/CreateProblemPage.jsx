import useCreateProblemState from "../hooks/useCreateProblemState.js";
import ProblemOverview from "../components/CreateProblemPage/ProblemOverview.jsx";
import ProblemPreview from "../components/CreateProblemPage/ProblemPreview.jsx";
import { FaArrowLeft, FaPlus, FaTrashAlt, FaSave, FaFileImport, FaCodeBranch, FaTimes, FaFire } from "react-icons/fa";
import { ALLOWED_PROBLEM_TAGS, ALLOWED_COMPANY_TAGS, SIGNATURE_TYPES } from "../data/problemFormOptions.js";
import { TextInput } from "../../../shared/ui/forms/TextInput.jsx";
import { TextArea } from "../../../shared/ui/forms/TextArea.jsx";
import { SelectInput } from "../../../shared/ui/forms/SelectInput.jsx";
import { MultiSelect } from "../../../shared/ui/forms/MultiSelect.jsx";
export default function CreateProblemPage() {
  const {
    navigate,
    loadExampleProblem,
    buttonSecondaryStyle,
    handleSaveDraft,
    loading,
    handleSubmit,
    cardStyle,
    headingStyle,
    formData,
    handleInputChange,
    loadingContests,
    upcomingContests,
    selectedTags,
    setSelectedTags,
    selectedCompanyTags,
    setSelectedCompanyTags,
    handleSignatureChange,
    handleParamChange,
    removeParameter,
    buttonDangerStyle,
    addParameter,
    removeTestCase,
    handleTestCaseChange,
    addTestCase,
    getDifficultyColor
  } = useCreateProblemState();
  return <div className="h-screen flex flex-col bg-zinc-950 text-zinc-300 font-sans selection:bg-orange-500/30 overflow-hidden">
      
      
      <header className="shrink-0 h-16 px-4 sm:px-6 lg:px-8 bg-zinc-950 border-b border-zinc-800 z-20 flex items-center justify-between ">
        <div className="flex items-center gap-4 min-w-0">
          <button onClick={() => navigate('/admin/problems')} className="group flex items-center gap-2 text-zinc-400 font-semibold text-xs tracking-wider bg-zinc-900 border border-zinc-800 rounded-md py-1.5 px-3 transition-colors hover:border-zinc-700 hover:text-zinc-200 shrink-0">
            <FaArrowLeft size={10} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="uppercase hidden sm:inline">Manage</span>
          </button>
          <div className="w-px h-5 bg-zinc-800 shrink-0 hidden sm:block" />
          <div className="min-w-0 flex flex-col justify-center">
            <h1 className="text-sm sm:text-base font-bold text-zinc-100 tracking-tight leading-none truncate flex items-center gap-2">
               <FaFire className="text-orange-500" size={14} /> Forge Problem
            </h1>
            <p className="text-xs uppercase tracking-wide font-bold text-zinc-500 leading-none mt-1 hidden sm:block">
              Auto-Compiler Engine Active
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button onClick={loadExampleProblem} type="button" className={buttonSecondaryStyle + " hidden sm:flex items-center gap-2"}>
            <FaFileImport size={10} /> Load Example
          </button>
          <button onClick={handleSaveDraft} type="button" disabled={loading} className={buttonSecondaryStyle}>
            Save Draft
          </button>
          <button onClick={handleSubmit} disabled={loading} className="bg-orange-500 hover:bg-orange-500 text-zinc-950 font-bold tracking-wider uppercase rounded-md py-2 px-5 text-xs transition-colors  disabled:opacity-50 flex items-center gap-2">
            {loading ? "Forging..." : <><FaSave size={12} /> Publish</>}
          </button>
        </div>
      </header>

      
      <div className="flex-1 min-h-0 max-w-[1800px] mx-auto w-full flex flex-col lg:flex-row p-4 sm:p-6 gap-6">
        
        
        
        
        <div className="flex-[1.3] xl:flex-[1.1] overflow-y-auto custom-scrollbar pr-2 pb-10">
          <form id="problem-form" onSubmit={handleSubmit} className="flex flex-col">
            
            
            <ProblemOverview cardStyle={cardStyle} headingStyle={headingStyle} TextInput={TextInput} formData={formData} handleInputChange={handleInputChange} SelectInput={SelectInput} loadingContests={loadingContests} upcomingContests={upcomingContests} MultiSelect={MultiSelect} ALLOWED_PROBLEM_TAGS={ALLOWED_PROBLEM_TAGS} selectedTags={selectedTags} setSelectedTags={setSelectedTags} ALLOWED_COMPANY_TAGS={ALLOWED_COMPANY_TAGS} selectedCompanyTags={selectedCompanyTags} setSelectedCompanyTags={setSelectedCompanyTags} />

            
            <div className={cardStyle}>
              <h2 className={headingStyle}>Problem Statement & Editorial</h2>
              <TextArea id="description" name="description" label="Description (Markdown)" value={formData.description} onChange={handleInputChange} rows={12} required placeholder="Write problem description using Markdown..." />
              <div className="mt-8 pt-6 border-t border-zinc-800/50">
                <TextArea id="solution" name="solution" label="Editorial / Solution (Optional)" value={formData.solution} onChange={handleInputChange} rows={8} placeholder="Explain the intuition and time complexity..." />
              </div>
            </div>

            
            <div className={`${cardStyle} border-orange-500/20 bg-zinc-900/80`}>
              <div className="flex items-center justify-between mb-6 border-b border-zinc-800/80 pb-3">
                <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-wide flex items-center gap-2"><FaCodeBranch className="text-orange-500" /> Engine Signature</h2>
                <span className="text-xs bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded border border-orange-500/20 font-bold uppercase tracking-wide">Auto-Compiler</span>
              </div>
              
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
            </div>

            
            <div className={cardStyle}>
              <h2 className={headingStyle}>Execution Test Cases</h2>
              {formData.testCasesData.map((tc, index) => <div key={`tc-${index}`} className="mb-6 p-4 bg-zinc-950 border border-zinc-800 rounded-lg ">
                  <div className="flex justify-between items-center mb-4 border-b border-zinc-800/50 pb-2">
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Test Case #{index + 1}</p>
                    {formData.testCasesData.length > 1 && <button type="button" onClick={() => removeTestCase(index)} className={buttonDangerStyle}><FaTrashAlt size={12} /></button>}
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <TextArea label="Raw Input (One Param per Line)" value={tc.input} onChange={e => handleTestCaseChange(index, "input", e.target.value)} rows={3} placeholder={`[2,7,11,15]\n9`} />
                    <TextArea label="Expected Output" value={tc.expectedOutput} onChange={e => handleTestCaseChange(index, "expectedOutput", e.target.value)} rows={3} placeholder="[0,1]" />
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer group w-max">
                    <input type="checkbox" checked={!!tc.isSample} onChange={() => handleTestCaseChange(index, "isSample", null, "checkbox")} className="w-3.5 h-3.5 rounded bg-zinc-900 border-zinc-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-zinc-950" />
                    <span className="text-xs font-bold uppercase tracking-wide text-zinc-500 group-hover:text-emerald-400 transition-colors">Mark as Sample (Visible in Preview)</span>
                  </label>
                </div>)}
              
              <button type="button" onClick={addTestCase} className={buttonSecondaryStyle + " w-full border-dashed border-zinc-700 bg-transparent hover:bg-zinc-800/50 hover:border-zinc-500"}>
                <FaPlus className="inline mr-1.5" /> Add Test Case
              </button>
            </div>
          </form>
        </div>

        
        
        
        <ProblemPreview formData={formData} getDifficultyColor={getDifficultyColor} selectedTags={selectedTags} selectedCompanyTags={selectedCompanyTags} />

      </div>
    </div>;
}
