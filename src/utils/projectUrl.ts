export const PROJECT_QUERY_PARAM = 'proyecto';

export function getProjectIdFromSearch(search: string): string | null {
  const params = new URLSearchParams(search);
  const value = params.get(PROJECT_QUERY_PARAM);
  return value && value.trim().length > 0 ? value.trim() : null;
}

export function buildShareableProjectUrl(projectId: string): string {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set(PROJECT_QUERY_PARAM, projectId);
  return url.toString();
}

export function buildHistoryUrlWithProject(projectId: string | null): string {
  const url = new URL(window.location.href);
  if (projectId) {
    url.searchParams.set(PROJECT_QUERY_PARAM, projectId);
  } else {
    url.searchParams.delete(PROJECT_QUERY_PARAM);
  }
  return `${url.pathname}${url.search}${url.hash}`;
}
