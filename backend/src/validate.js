import { z } from 'zod';

// notes.id is a Postgres INTEGER, so a larger value can never exist.
// Reject it before the query so Postgres never replies with its own error.
export const INT4_MAX = 2_147_483_647;

const idMessage = 'Identifikuesi i shënimit nuk është i vlefshëm.';

export function parsePositiveInt(value) {
  if (typeof value !== 'string' || !/^[1-9]\d*$/.test(value)) return null;
  const n = Number(value);
  if (!Number.isSafeInteger(n) || n > INT4_MAX) return null;
  return n;
}

const patchSchema = z
  .object({
    title: z
      .string({ invalid_type_error: 'Titulli duhet të jetë tekst.' })
      .trim()
      .min(1, 'Titulli nuk mund të jetë bosh.')
      .max(200, 'Titulli mund të ketë deri në 200 karaktere.')
      .optional(),
    body: z
      .string({ invalid_type_error: 'Teksti duhet të jetë tekst.' })
      .max(50_000, 'Teksti mund të ketë deri në 50 000 karaktere.')
      .optional(),
  })
  .strict()
  .refine((data) => data.title !== undefined || data.body !== undefined, {
    message: 'Dërgoni titullin ose tekstin e shënimit.',
  });

function zodToError(error) {
  const errors = {};
  let message = 'Të dhënat nuk janë të vlefshme.';
  for (const issue of error.issues) {
    if (issue.code === 'unrecognized_keys') {
      message = 'Kërkesa përmban fusha të panjohura.';
      continue;
    }
    const key = issue.path[0];
    if (key === 'title' || key === 'body') {
      errors[key] = issue.message;
      continue;
    }
    if (issue.message) message = issue.message;
  }
  return {
    message: errors.title || errors.body || message,
    errors: Object.keys(errors).length ? errors : undefined,
  };
}

export function parseNoteId(value) {
  const id = parsePositiveInt(value);
  if (id == null) return { ok: false, message: idMessage };
  return { ok: true, id };
}

export function parsePatch(body) {
  if (body === undefined) {
    return { ok: false, message: 'Dërgoni titullin ose tekstin e shënimit.' };
  }
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, message: 'Të dhënat nuk janë të vlefshme.' };
  }
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return { ok: false, ...zodToError(parsed.error) };
  return { ok: true, data: parsed.data };
}
