# JavaScript String Methods Cheatsheet

Strings are **immutable**: every method returns a new value, the original never changes.
Sample used below: `const s = "Hello World"`

## Property

| Property | Explanation | Example |
|---|---|---|
| `length` | Number of UTF-16 characters | `s.length` → `11` |

## Access a character

| Method | Explanation | Example |
|---|---|---|
| `charAt(i)` | Char at index, `""` if out of range | `s.charAt(1)` → `"e"` |
| `at(i)` | Char at index, negative counts from end | `s.at(-1)` → `"d"` |
| `s[i]` | Bracket access, `undefined` if out of range | `s[0]` → `"H"` |
| `charCodeAt(i)` | UTF-16 code of char | `s.charCodeAt(0)` → `72` |
| `codePointAt(i)` | Full Unicode code point (emoji safe) | `"😀".codePointAt(0)` → `128512` |

## Search

| Method | Explanation | Example |
|---|---|---|
| `indexOf(x)` | First index of `x`, `-1` if none | `s.indexOf("o")` → `4` |
| `lastIndexOf(x)` | Last index of `x`, `-1` if none | `s.lastIndexOf("o")` → `7` |
| `includes(x)` | Contains `x`? returns boolean | `s.includes("World")` → `true` |
| `startsWith(x)` | Begins with `x`? | `s.startsWith("He")` → `true` |
| `endsWith(x)` | Ends with `x`? | `s.endsWith("ld")` → `true` |
| `search(regex)` | Index of first regex match, `-1` if none | `s.search(/W/)` → `6` |
| `match(regex)` | First match (or all with `g` flag) | `s.match(/o/g)` → `["o","o"]` |
| `matchAll(regex)` | Iterator of all matches (needs `g`) | `[..."a1b2".matchAll(/\d/g)].length` → `2` |

## Extract

| Method | Explanation | Example |
|---|---|---|
| `slice(start, end)` | Part from start to end (excl.), negatives allowed | `s.slice(0, 5)` → `"Hello"` |
| `substring(start, end)` | Like slice, no negatives, swaps if start > end | `s.substring(6)` → `"World"` |
| `substr(start, len)` | Start + length. **Deprecated**, use `slice` | `s.substr(6, 3)` → `"Wor"` |

## Change case

| Method | Explanation | Example |
|---|---|---|
| `toUpperCase()` | All caps | `s.toUpperCase()` → `"HELLO WORLD"` |
| `toLowerCase()` | All small | `s.toLowerCase()` → `"hello world"` |
| `toLocaleUpperCase()` | Caps using locale rules | `"i".toLocaleUpperCase("tr")` → `"İ"` |
| `toLocaleLowerCase()` | Small using locale rules | `"I".toLocaleLowerCase("tr")` → `"ı"` |

## Trim and pad

| Method | Explanation | Example |
|---|---|---|
| `trim()` | Remove whitespace both ends | `"  hi  ".trim()` → `"hi"` |
| `trimStart()` | Remove leading whitespace | `"  hi".trimStart()` → `"hi"` |
| `trimEnd()` | Remove trailing whitespace | `"hi  ".trimEnd()` → `"hi"` |
| `padStart(n, c)` | Pad left until length `n` | `"5".padStart(3, "0")` → `"005"` |
| `padEnd(n, c)` | Pad right until length `n` | `"5".padEnd(3, "0")` → `"500"` |

## Replace, split, join

| Method | Explanation | Example |
|---|---|---|
| `replace(a, b)` | Replace first match (all with regex `g`) | `s.replace("o", "0")` → `"Hell0 World"` |
| `replaceAll(a, b)` | Replace every match | `s.replaceAll("o", "0")` → `"Hell0 W0rld"` |
| `split(sep)` | String → array | `"a,b,c".split(",")` → `["a","b","c"]` |
| `concat(...x)` | Join strings (prefer `+` or template literal) | `"a".concat("b", "c")` → `"abc"` |
| `repeat(n)` | Repeat `n` times | `"ab".repeat(3)` → `"ababab"` |

## Compare and normalize

| Method | Explanation | Example |
|---|---|---|
| `localeCompare(x)` | `-1`, `0`, `1` for sort order | `"a".localeCompare("b")` → `-1` |
| `normalize()` | Unicode normal form, for accent compare | `"é".normalize() === "é"` → `true` |
| `isWellFormed()` | No lone surrogates? | `"ok".isWellFormed()` → `true` |
| `toWellFormed()` | Replace lone surrogates with `�` | `"a\uD800".toWellFormed()` → `"a�"` |

## Convert

| Method | Explanation | Example |
|---|---|---|
| `toString()` | Value → string | `(200).toString()` → `"200"` |
| `String(x)` | Any value → string (safe for `null`) | `String(null)` → `"null"` |
| `valueOf()` | Primitive value of String object | `new String("a").valueOf()` → `"a"` |
| `Number(x)` | String → number, strict | `Number("500")` → `500` |
| `parseInt(x, 10)` | Leading integer, stops at junk | `parseInt("600px")` → `600` |
| `parseFloat(x)` | Leading decimal | `parseFloat("3.14rem")` → `3.14` |

## Static methods

| Method | Explanation | Example |
|---|---|---|
| `String.fromCharCode(n)` | Code → char | `String.fromCharCode(65)` → `"A"` |
| `String.fromCodePoint(n)` | Code point → char (emoji safe) | `String.fromCodePoint(128512)` → `"😀"` |
| `String.raw` | Template tag, ignores escapes | ``String.raw`a\nb` `` → `"a\\nb"` |

## Quick picks

- Copy part of text → `slice`
- Check presence → `includes`
- Replace all → `replaceAll`
- Clean user input → `trim` + `toLowerCase`
- Reverse a string → `[...s].reverse().join("")`
- Build text with values → template literal: `` `Hi ${name}` ``
