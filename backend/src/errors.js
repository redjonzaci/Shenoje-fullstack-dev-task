export function sendError(res, status, message, extra = {}) {
  const body = { success: false, message };
  if (extra.errors) body.errors = extra.errors;
  res.status(status).json(body);
}
