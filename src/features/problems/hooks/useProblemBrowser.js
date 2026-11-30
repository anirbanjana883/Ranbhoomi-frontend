import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { listProblems, listTags, listCompanies } from '../services/problemApi';
import { PAGE_SIZE } from '../services/problemContracts';
export default function useProblemBrowser() {
  const [params, setParams] = useSearchParams();
  const search = params.get('search') || '';
  const difficulty = params.get('difficulty') || '';
  const tag = params.get('tag') || '';
  const company = params.get('company') || '';
  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1);
  const [problems, setProblems] = useState([]);
  const [tags, setTags] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterError, setFilterError] = useState('');
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    const timeout = setTimeout(async () => {
      try {
        const data = await listProblems({
          search,
          difficulty,
          tag,
          company,
          page
        }, controller.signal);
        if (!controller.signal.aborted) setProblems(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.response?.data?.message || 'Couldn’t load problems. Please try again.');
          setProblems([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 250);
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search, difficulty, tag, company, page, revision]);
  useEffect(() => {
    const controller = new AbortController();
    Promise.allSettled([listTags(controller.signal), listCompanies(controller.signal)]).then(([tagResult, companyResult]) => {
      if (controller.signal.aborted) return;
      if (tagResult.status === 'fulfilled') setTags(tagResult.value);
      if (companyResult.status === 'fulfilled') setCompanies(companyResult.value);
      if (tagResult.status === 'rejected' || companyResult.status === 'rejected') setFilterError('Some filters are unavailable. You can still search and browse problems.');
    });
    return () => controller.abort();
  }, []);
  const updateFilter = (key, value) => {
    setParams(previous => {
      const next = new URLSearchParams(previous);
      if (value) next.set(key, String(value));else next.delete(key);
      if (key !== 'page') next.delete('page');
      return next;
    }, {
      replace: key === 'search'
    });
  };
  return {
    filters: {
      search,
      difficulty,
      tag,
      company,
      page
    },
    problems,
    tags,
    companies,
    loading,
    error,
    filterError,
    updateFilter,
    resetFilters: () => setParams({}),
    retry: () => setRevision(value => value + 1),
    hasNext: problems.length === PAGE_SIZE
  };
}
