# Reading a retry count from `.env`

```js
retryCount: parseInt(process.env.RETRY_COUNT || '3', 10)
```

This sets `retryCount` to the number in the `RETRY_COUNT` environment variable, or to `3` if the variable is not set.

## Explanation

The expression is evaluated from the inside out.

### 1. `process.env.RETRY_COUNT`

Reads the environment variable named `RETRY_COUNT`. An environment variable is always a **string**, or `undefined` if it is not set.

```
RETRY_COUNT=5   ->   process.env.RETRY_COUNT is "5"
```

### 2. `|| '3'`

The OR operator supplies a default. If the left side is falsy (`undefined` or an empty string `""`), the result is `'3'`.

`RETRY_COUNT=0` is kept as `"0"`, because a non-empty string is truthy.

### 3. `parseInt(..., 10)`

Converts the string to a whole number. The second argument, `10`, is the radix: read the string as a decimal (base 10) number.

### Results

| `RETRY_COUNT` in `.env` | Value passed to `parseInt` | `retryCount` |
|-------------------------|----------------------------|--------------|
| `5`                     | `"5"`                      | `5`          |
| not set                 | `'3'`                      | `3`          |
| empty (`RETRY_COUNT=`)  | `'3'`                      | `3`          |
| `0`                     | `"0"`                      | `0`          |
| `2.9`                   | `"2.9"`                    | `2`          |
| `abc`                   | `"abc"`                    | `NaN`        |

The default covers a missing value, not an invalid one.

## Steps to use `dotenv`

Package: https://www.npmjs.com/package/dotenv

**Step 1: Install the package**

```bash
npm i dotenv
```

**Step 2: Create a `.env` file** with `KEY=value` pairs. Every value is read as a string.

```
RETRY_COUNT=5
```

**Step 3: Load it at the top of your JavaScript file**

```js
require('dotenv').config()
```

**Step 4: Access a key with `process.env.<KEY>`**

```js
console.log(process.env.RETRY_COUNT) // "5"
```

## Things to remember

- `dotenv` looks for `.env` in the folder you run `node` from, not the folder of the `.js` file. If `.env` is in the project root, run the script from the root:

  ```bash
  node chapter_12_Objects/116_Obj_Real.js
  ```

- Add `.env` to `.gitignore`. It often holds passwords and API keys, which should not be committed.
