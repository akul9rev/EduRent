// Build a new update document from known fields, never pass a request body to MongoDB.
export function editableFields(body, fields) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  const changes = {};
  for (const name of fields) {
    if (!Object.hasOwn(body, name)) continue;
    const value = body[name];
    if (['images', 'allowedColleges', 'partnerColleges'].includes(name)) {
      if (!Array.isArray(value) || !value.every(item => typeof item === 'string')) return null;
      changes[name] = [...value];
    } else if (name === 'provider' || name === 'specifications') {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
      const entries = Object.entries(value);
      if (entries.some(([key, item]) => !key || /[.$\x00]/.test(key)
          || ['__proto__', 'constructor', 'prototype'].includes(key) || typeof item !== 'string')) return null;
      changes[name] = Object.fromEntries(entries);
    } else if (['string', 'boolean', 'number'].includes(typeof value)) {
      changes[name] = value;
    } else return null;
  }
  return Object.keys(changes).length ? changes : null;
}
