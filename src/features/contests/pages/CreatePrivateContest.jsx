import useCreatePrivateContestState from "../hooks/useCreatePrivateContestState.js";
import ContestForm from "../components/CreatePrivateContest/ContestForm.jsx";
import { FaArrowLeft } from "react-icons/fa";
import { LoadingSpinner } from "../components/CreatePrivateContest/LoadingSpinner.jsx";
import { ContestInput } from "../components/CreatePrivateContest/ContestInput.jsx";
import { ContestTextarea } from "../components/CreatePrivateContest/ContestTextarea.jsx";
import { ContestSelect } from "../components/CreatePrivateContest/ContestSelect.jsx";
import { ProblemSelector } from "../components/CreatePrivateContest/ProblemSelector.jsx";
import { SuccessModal } from "../components/CreatePrivateContest/SuccessModal.jsx";
function CreatePrivateContest() {
  const {
    navigate,
    handleSubmit,
    formData,
    handleInputChange,
    hours,
    minutes,
    loadingProblems,
    allProblems,
    selectedProblems,
    handleAddProblem,
    handleRemoveProblem,
    loading,
    buttonStyle,
    successData
  } = useCreatePrivateContestState();
  return <>
      
      <button onClick={() => navigate("/contests")} className="fixed top-24 left-4 z-40 text-orange-500 font-bold bg-zinc-950/80 px-4 py-2 rounded-full border border-orange-600/50 hover:text-orange-400 flex items-center gap-2">
        <FaArrowLeft /> <span className="hidden sm:inline">Back</span>
      </button>

      <ContestForm handleSubmit={handleSubmit} ContestInput={ContestInput} formData={formData} handleInputChange={handleInputChange} ContestTextarea={ContestTextarea} ContestSelect={ContestSelect} hours={hours} minutes={minutes} loadingProblems={loadingProblems} LoadingSpinner={LoadingSpinner} ProblemSelector={ProblemSelector} allProblems={allProblems} selectedProblems={selectedProblems} handleAddProblem={handleAddProblem} handleRemoveProblem={handleRemoveProblem} loading={loading} buttonStyle={buttonStyle} />

      
      {successData && <SuccessModal inviteCode={successData.inviteCode} slug={successData.slug} onClose={() => navigate(`/contest/${successData.slug}`)} />}
    </>;
}
export default CreatePrivateContest;
