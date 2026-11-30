import API from '../../../api/axios';
import { buildProblemParams, unwrapList } from './problemContracts';
export async function listProblems(filters, signal) {
  const params = buildProblemParams(filters);
  return unwrapList(await API.get('/problems', {
    params,
    signal
  }));
}
export const listTags = async signal => unwrapList(await API.get('/tags/problems', {
  signal
}));
export const listCompanies = async signal => unwrapList(await API.get('/tags/companies', {
  signal
}));
