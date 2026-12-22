/**
 * Names that only make sense inside somebody's source code: constants, scoped names,
 * file names and function calls. Specifications describe behaviour, so none belong there.
 */
const CODE_NAMES = [
  /\b(?:AF|BNC|DF|EF|FX|GA|IE|IF|IMM|MOD|PF|SLOT|STAT|STATE|TR)_[A-Z0-9_]+\b/g,
  /\b(?:fx|pcf)_\w+/g,
  /\b\w+::\w+/g,
  /\b\w+\.(?:cpp|hpp|h|py|js|java|ml)\b/g,
  /\b[A-Za-z]+[a-z][A-Z]\w*\(/g,
];

/** Return the distinct code names found in `text`. */
export const findCodeNames = (text) =>
  [...new Set(CODE_NAMES.flatMap((pattern) => text.match(pattern) ?? []))];
