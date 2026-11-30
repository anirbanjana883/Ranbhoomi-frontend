import useEditProblemState from "../hooks/useEditProblemState.js";
import ProblemOverview from "../components/EditProblemPage/ProblemOverview.jsx";
import SignatureBuilder from "../components/EditProblemPage/SignatureBuilder.jsx";
import TestCasesManagement from "../components/EditProblemPage/TestCasesManagement.jsx";
import ProblemPreview from "../components/EditProblemPage/ProblemPreview.jsx";
import { FaArrowLeft, FaSave, FaFire } from "react-icons/fa";
import { ALLOWED_PROBLEM_TAGS, ALLOWED_COMPANY_TAGS, SIGNATURE_TYPES } from "../data/problemFormOptions.js";
import { LoadingSpinner } from "../components/EditProblemPage/LoadingSpinner.jsx";
import { TextInput } from "../../../shared/ui/forms/TextInput.jsx";
import { TextArea } from "../../../shared/ui/forms/TextArea.jsx";
import { SelectInput } from "../../../shared/ui/forms/SelectInput.jsx";
import { MultiSelect } from "../../../shared/ui/forms/MultiSelect.jsx";
export default function EditProblemPage() {
  const {
    loading,
    navigate,
    slug,
    handleSaveDraft,
    saving,
    loadingDropdowns,
    buttonSecondaryStyle,
    handleSubmit,
    cardStyle,
    headingStyle,
    formData,
    handleInputChange,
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
    testCases,
    handleDeleteTestCase,
    newTestCase,
    handleNewTestCaseChange,
    handleAddTestCase,
    getDifficultyColor
  } = useEditProblemState();
  if (loading) return <LoadingSpinner />;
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
               <FaFire className="text-orange-500" size={14} /> Edit Problem
            </h1>
            <p className="text-xs uppercase tracking-wide font-bold text-zinc-500 leading-none mt-1 hidden sm:block">
              {slug}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button onClick={handleSaveDraft} type="button" disabled={saving || loadingDropdowns} className={buttonSecondaryStyle}>
            Save Draft
          </button>
          <button onClick={handleSubmit} disabled={saving || loadingDropdowns} className="bg-orange-500 hover:bg-orange-500 text-zinc-950 font-bold tracking-wider uppercase rounded-md py-2 px-5 text-xs transition-colors  disabled:opacity-50 flex items-center gap-2">
            {saving ? "Saving..." : <><FaSave size={12} /> Publish Updates</>}
          </button>
        </div>
      </header>

      
      <div className="flex-1 min-h-0 max-w-[1800px] mx-auto w-full flex flex-col lg:flex-row p-4 sm:p-6 gap-6">
        
        
        
        
        <div className="flex-[1.3] xl:flex-[1.1] overflow-y-auto custom-scrollbar pr-2 pb-10">
          <form id="edit-problem-form" onSubmit={handleSubmit} className="flex flex-col">
            
            
            <ProblemOverview cardStyle={cardStyle} headingStyle={headingStyle} TextInput={TextInput} formData={formData} handleInputChange={handleInputChange} SelectInput={SelectInput} loadingDropdowns={loadingDropdowns} upcomingContests={upcomingContests} MultiSelect={MultiSelect} ALLOWED_PROBLEM_TAGS={ALLOWED_PROBLEM_TAGS} selectedTags={selectedTags} setSelectedTags={setSelectedTags} ALLOWED_COMPANY_TAGS={ALLOWED_COMPANY_TAGS} selectedCompanyTags={selectedCompanyTags} setSelectedCompanyTags={setSelectedCompanyTags} />

            
            <div className={cardStyle}>
              <h2 className={headingStyle}>Problem Statement & Editorial</h2>
              <TextArea id="description" name="description" label="Description (Markdown)" value={formData.description} onChange={handleInputChange} rows={12} required />
              <div className="mt-8 pt-6 border-t border-zinc-800/50">
                <TextArea id="solution" name="solution" label="Editorial / Solution (Optional)" value={formData.solution} onChange={handleInputChange} rows={8} />
              </div>
            </div>

            
            <SignatureBuilder cardStyle={cardStyle} TextInput={TextInput} formData={formData} handleSignatureChange={handleSignatureChange} SelectInput={SelectInput} SIGNATURE_TYPES={SIGNATURE_TYPES} handleParamChange={handleParamChange} removeParameter={removeParameter} buttonDangerStyle={buttonDangerStyle} addParameter={addParameter} buttonSecondaryStyle={buttonSecondaryStyle} />

            
            <TestCasesManagement cardStyle={cardStyle} testCases={testCases} handleDeleteTestCase={handleDeleteTestCase} saving={saving} buttonDangerStyle={buttonDangerStyle} TextArea={TextArea} newTestCase={newTestCase} handleNewTestCaseChange={handleNewTestCaseChange} handleAddTestCase={handleAddTestCase} buttonSecondaryStyle={buttonSecondaryStyle} />

          </form>
        </div>

        
        
        
        <ProblemPreview formData={formData} getDifficultyColor={getDifficultyColor} selectedTags={selectedTags} selectedCompanyTags={selectedCompanyTags} testCases={testCases} />

      </div>
    </div>;
}
