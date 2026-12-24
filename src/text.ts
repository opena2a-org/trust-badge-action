// Control characters, format characters (the bidirectional controls among them), and the line and
// paragraph separators: the characters that end a log line, or change how it reads, without showing.
const HIDDEN_CHARACTERS = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu;

// At most this many characters of a refused value are quoted.
const MAX_QUOTED_LENGTH = 80;

/**
 * The text on one line: without its control and format characters and its line and paragraph
 * separators.
 */
export function singleLine(text: string): string {
  return text.replace(HIDDEN_CHARACTERS, '');
}

/**
 * Text from outside the action as an error message quotes it: on one line, cut to 80 characters.
 */
export function quotable(text: string): string {
  return Array.from(singleLine(text)).slice(0, MAX_QUOTED_LENGTH).join('');
}
