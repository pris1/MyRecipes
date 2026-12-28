// Convert multiline recipe input into an array of non-empty strings.
export function textToArray(text) {
  return text
    .split('\n')
    .map((item) => item.trim())
    .filter((item) => item !== '');
}

// Convert stored recipe arrays into multiline text for editing.
export function arrayToText(items) {
  if (Array.isArray(items)) {
    return items.join('\n');
  }

  return typeof items === 'string' ? items : '';
}
