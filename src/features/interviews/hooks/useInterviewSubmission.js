import { useEffect, useRef } from 'react';
import { toast } from 'react-hot-toast';
import API from '../../../api/axios';
import useSubmissionPolling from '../../../shared/hooks/useSubmissionPolling';
export default function useInterviewSubmission({
  problem,
  code,
  selectedLanguage,
  setIsSubmitting,
  setSubmissionResult
}) {
  const activeId = useRef(null);
  const {
    startPolling
  } = useSubmissionPolling();
  useEffect(() => () => {
    activeId.current = null;
  }, []);
  return async () => {
    if (!problem || !code.trim()) {
      toast.error('Select a problem and enter your code first.');
      return;
    }
    if (activeId.current) return;
    activeId.current = 'creating';
    setIsSubmitting(true);
    setSubmissionResult(null);
    try {
      const {
        data
      } = await API.post('/submissions', {
        slug: problem.slug,
        language: selectedLanguage,
        code
      });
      if (!activeId.current) return;
      const id = data?.data?.submissionId || data?.submissionId;
      if (!id) throw new Error('The server did not return a submission ID.');
      activeId.current = id;
      startPolling({
        url: `/submissions/status/${id}`,
        isActive: () => activeId.current === id,
        onResult: result => {
          activeId.current = null;
          setIsSubmitting(false);
          setSubmissionResult(result);
        },
        onTimeout: () => {
          activeId.current = null;
          setIsSubmitting(false);
          toast.error('Evaluation is taking longer than expected. Check your practice submissions later.');
        }
      });
    } catch (error) {
      activeId.current = null;
      setIsSubmitting(false);
      toast.error(error.response?.data?.message || error.message || 'Submission failed.');
    }
  };
}
