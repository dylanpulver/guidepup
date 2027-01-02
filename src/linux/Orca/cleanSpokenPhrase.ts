const SSML_ENTITIES: Record<string, string> = {
  amp: "&",
  apos: "'",
  gt: ">",
  lt: "<",
  quot: '"',
};

export function cleanSpokenPhrase(spokenPhrase: string): string {
  return (
    spokenPhrase
      .replace(
        /<sub\b[^>]*\balias=(?:"([^"]*)"|'([^']*)')[^>]*>.*?<\/sub>/gi,
        (_, doubleQuoted, singleQuoted) => doubleQuoted ?? singleQuoted,
      )
      .replace(/<[^>]+>/g, "")
      // Decode in one pass, after the tags are gone, so escaped text is
      // neither stripped as markup nor decoded twice.
      .replace(/&(amp|apos|gt|lt|quot);/g, (_, name) => SSML_ENTITIES[name])
      .replace(/\s+/g, " ")
      .trim()
  );
}
