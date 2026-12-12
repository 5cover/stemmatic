Stemmatic reference frequency tables

English Wikipedia and German news:
  Source: Leipzig Corpora Collection, Leipzig University.
  API and license declaration: https://api.wortschatz-leipzig.de/ws/v3/api-docs
  License: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
  English Wikipedia uses the first 25,000 entries of eng_wikipedia_2012_1M
  with the published denominator of 19,473,552 tokens. German news uses
  all 40,982 source entries of deu_news_2010_10K with 171,989 tokens.

English subtitles:
  Source: FrequencyWords by Hermit Dave, derived from OPUS OpenSubtitles 2018.
  https://github.com/hermitdave/FrequencyWords/tree/525f9b560de45753a5ea01069454e72e9aa541c6/content/2018/en
  License: CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/
  Uses the published en_50k.txt list. The denominator is 725,119,374
  occurrences represented in that list, not the total of OpenSubtitles.
  The adapted table is distributed under the same license.

Changes: converted source entries to JSON word/count pairs, lowercased
words, and added counts for case variants. No source text is included.
Tokenization remains that of each provider. Unlisted words in the two
truncated tables may occur in the underlying corpora.

SUBTLEX-US was reviewed but is not bundled. The official source reports a
51-million-word corpus but does not state explicit redistribution terms.
The subtlex-word-frequencies npm wrapper is ISC-licensed, which by itself
does not establish the terms of the underlying SUBTLEX-US data.
https://www.ugent.be/pp/experimentele-psychologie/en/research/documents/subtlexus/overview.htm
https://www.npmjs.com/package/subtlex-word-frequencies
