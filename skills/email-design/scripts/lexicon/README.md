# Lexicon

One file per language: `[regular expression source, why it is a problem]`, matched as whole words, ignoring case. A match
is a question for the writer, not a verdict. `slop.mjs` loads every language unless `--lang` narrows it.

Add only phrases that are generic in email or marketing for that language, with a reason that tells the writer what to
do instead. Translating the English list word by word does not work: collect phrases from real messages.
