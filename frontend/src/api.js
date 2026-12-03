// Thin wrapper around fetch. Every error from our API has { success: false, message, errors? },
// so the UI can show `message` as it is.

export class ApiError extends Error {
  constructor(message, { status = 0, errors } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

const NETWORK_MESSAGE = 'Nuk u arrit lidhja me serverin. Provoni përsëri.';
const FALLBACK_MESSAGE = 'Ndodhi një gabim. Provoni përsëri.';

export async function api(path, { userId, method = 'GET', body } = {}) {
  const headers = {};
  if (userId != null) headers['X-User-Id'] = String(userId);
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(NETWORK_MESSAGE);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok || data?.success === false) {
    throw new ApiError(data?.message || FALLBACK_MESSAGE, { status: res.status, errors: data?.errors });
  }
  return data;
}
