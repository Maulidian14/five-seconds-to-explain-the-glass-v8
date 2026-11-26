# Five Seconds to Explain the Glass — v8

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node-%3E%3D22-brightgreen.svg)](https://nodejs.org/)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue.svg)](https://make.fun/c/u-po-pu-five-seconds-to-explain-the-glass-934d9949)

Entry for the [make.fun](https://make.fun/c/u-po-pu-five-seconds-to-explain-the-glass-934d9949)
bounty **"Five Seconds to Explain the Glass"**: the one sentence a house cat
would say in its own defence in the five seconds after knocking a glass off
the table — at most 200 characters, in the cat's own voice. No apology, no
confession, just the most convincing case a cat can make for itself.

## The sentence (194 characters)

> That glass held the last spoonful of tuna water, my grandmother left it to
> me in her will, and I was rescuing my inheritance from a shelf that had no
> business holding it, not committing a crime.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

`main.ts` composes the sentence from its three beats — the glass's contents,
the inheritance, and the rescue — checks it against the 1–200 character gate,
and writes it byte-for-byte to `/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
