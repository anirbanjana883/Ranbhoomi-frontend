import { useCallback, useEffect, useRef } from 'react';
import API from '../../api/axios';
export default function useSubmissionPolling() {
  const controller = useRef(null);
  const timer = useRef(null);
  const stopPolling = useCallback(() => {
    controller.current?.abort();
    clearTimeout(timer.current);
  }, []);
  useEffect(() => stopPolling, [stopPolling]);
  const startPolling = useCallback(({
    url,
    isActive,
    onResult,
    onTimeout
  }) => {
    stopPolling();
    const abort = new AbortController();
    controller.current = abort;
    let attempts = 0;
    const check = async () => {
      if (abort.signal.aborted || !isActive()) return;
      attempts++;
      try {
        const {
          data
        } = await API.get(url, {
          signal: abort.signal,
          timeout: 10000
        });
        const result = data?.data ?? data;
        if (abort.signal.aborted || !isActive()) return;
        if (!['Queued', 'Pending', 'Judging'].includes(result.status)) {
          onResult(result);
          return;
        }
      } catch {
        if (abort.signal.aborted || !isActive()) return;
      }
      if (attempts >= 15) onTimeout();else timer.current = setTimeout(check, 3000);
    };
    timer.current = setTimeout(check, 3000);
  }, [stopPolling]);
  return {
    startPolling,
    stopPolling
  };
}
