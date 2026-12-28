// Check whether a value is a non-empty array of non-blank strings.
function isNonEmptyStringArray(value) {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every(
      (item) => typeof item === 'string' && item.trim().length > 0
    )
  );
}

module.exports = { isNonEmptyStringArray };