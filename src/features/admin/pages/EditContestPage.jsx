import useEditContestState from "../hooks/useEditContestState.js";
import MainContentArea from "../components/EditContestPage/MainContentArea.jsx";
import { LoadingSpinner } from "../components/EditContestPage/LoadingSpinner.jsx";
import { FormInput } from "../components/EditContestPage/FormInput.jsx";
import { FormTextarea } from "../components/EditContestPage/FormTextarea.jsx";
import { FormSelect } from "../components/EditContestPage/FormSelect.jsx";
import { hours } from "../data/EditContestPage/hours.js";
import { minutes } from "../data/EditContestPage/minutes.js";
import { ProblemSelector } from "../components/EditContestPage/ProblemSelector.jsx";
export default function EditContestPage() {
  const {
    loading,
    navigate,
    handleSubmit,
    formData,
    handleInputChange,
    loadingProblems,
    allProblems,
    selectedProblems,
    handleAddProblem,
    handleRemoveProblem,
    saving
  } = useEditContestState();
  if (loading) return <LoadingSpinner />;
  return <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-orange-500/30">
      
      
      
      <MainContentArea navigate={navigate} handleSubmit={handleSubmit} FormInput={FormInput} formData={formData} handleInputChange={handleInputChange} FormTextarea={FormTextarea} FormSelect={FormSelect} hours={hours} minutes={minutes} loadingProblems={loadingProblems} ProblemSelector={ProblemSelector} allProblems={allProblems} selectedProblems={selectedProblems} handleAddProblem={handleAddProblem} handleRemoveProblem={handleRemoveProblem} saving={saving} />
    </div>;
}
