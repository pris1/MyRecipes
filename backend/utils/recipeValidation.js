// Check whether a value is a non-empty array of non-blank strings.
function isNonEmptyStringArray(value) {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => typeof item === 'string' && item.trim().length > 0)
  );
}
// Validate an optional image URL before Mongoose type casting.
function isValidImageUrl(value) {
  if (value === undefined) {
    return true;
  }

  if (typeof value !== 'string') {
    return false;
  }

  const trimmedValue = value.trim();

  if (trimmedValue === '') {
    return true;
  }

  if (!/^https?:\/\/[^\s]+$/.test(trimmedValue)) {
    return false;
  }

  try {
    return Boolean(new URL(trimmedValue).hostname);
  } catch {
    return false;
  }
}
module.exports = { isNonEmptyStringArray, isValidImageUrl };
