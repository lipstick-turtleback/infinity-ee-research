const KEYWORDS = new Set([
  '$schema', 'title', 'description', 'type', 'enum', 'const', 'required', 'properties',
  'additionalProperties', 'items', 'minItems', 'pattern', 'minLength', 'minimum', 'maximum',
]);

const typeOf = (value) => (value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value);

const matchesType = (value, type) =>
  type === 'integer' ? Number.isInteger(value) : typeOf(value) === type;

/**
 * Validate a value against the JSON Schema subset this project uses.
 * Unsupported keywords throw, so a schema can never be silently half-checked.
 * @returns {string[]} error messages; empty when valid
 */
export function validate(schema, value, at = '$') {
  for (const key of Object.keys(schema)) {
    if (!KEYWORDS.has(key)) throw new Error(`Unsupported schema keyword: ${key}`);
  }
  const errors = [];
  if (schema.type) {
    const types = [schema.type].flat();
    if (!types.some((t) => matchesType(value, t))) {
      return [`${at}: expected ${types.join(' or ')}, got ${typeOf(value)}`];
    }
  }
  if (schema.enum && !schema.enum.includes(value)) {
    errors.push(`${at}: must be one of ${schema.enum.join(', ')}`);
  }
  if ('const' in schema && value !== schema.const) errors.push(`${at}: must be ${schema.const}`);
  if (typeof value === 'string') {
    if (schema.minLength && value.length < schema.minLength) errors.push(`${at}: too short`);
    if (schema.pattern && !new RegExp(schema.pattern, 'u').test(value)) {
      errors.push(`${at}: does not match ${schema.pattern}`);
    }
  }
  if (typeof value === 'number') {
    if (value < schema.minimum) errors.push(`${at}: below minimum ${schema.minimum}`);
    if (value > schema.maximum) errors.push(`${at}: above maximum ${schema.maximum}`);
  }
  if (Array.isArray(value)) {
    if (value.length < schema.minItems) errors.push(`${at}: needs at least ${schema.minItems} items`);
    if (schema.items) value.forEach((v, i) => errors.push(...validate(schema.items, v, `${at}[${i}]`)));
  }
  if (typeOf(value) === 'object') {
    for (const key of schema.required ?? []) {
      if (!Object.hasOwn(value, key)) errors.push(`${at}: missing "${key}"`);
    }
    for (const [key, child] of Object.entries(value)) {
      const childSchema = schema.properties?.[key];
      if (childSchema) errors.push(...validate(childSchema, child, `${at}.${key}`));
      else if (schema.additionalProperties === false) errors.push(`${at}: unexpected "${key}"`);
    }
  }
  return errors;
}
