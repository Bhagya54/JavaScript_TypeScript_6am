# JavaScript & TypeScript

Practice code for learning JavaScript and TypeScript, organized by chapter.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)

Verify setup:

```bash
node chapter_01_Basics/03_JS_Verify_Setup.js
```

## Structure

| Chapter | Topics |
|---------|--------|
| [chapter_01_Basics](chapter_01_Basics/) | `console.log`, `let` variables, block scope, loops, functions, `process.platform` / `process.arch`, hot code |
| [chapter_02_JavaScriptBasics](chapter_02_JavaScriptBasics/) | Identifiers, literals, operators, statements |
| [chapter_03_Identifier_Literals](chapter_03_Identifier_Literals/) | Identifier rules, naming conventions, comments, keywords |
| [chapter_04_Var_Let_Const_Scope](chapter_04_Var_Let_Const_Scope/) | `var` / `let` / `const`, function vs block scope, hoisting, TDZ |
| [chapter_05_Literal](chapter_05_Literal/) | Literals, `typeof`, `null` vs `undefined`, number literals, string literals, template literals |
| [chapter_06_Operators](chapter_06_Operators/) | Assignment, arithmetic, modulus, exponentiation, compound assignment, comparison, loose vs strict equality, logical, string concatenation, ternary, `typeof` |
| [chapter_07_ControlStatements](chapter_07_ControlStatements/) | `if` / `else if` / `else`, nested conditions, truthy / falsy, even/odd, grade calculator, leap year |
| [chapter_08_Loops](chapter_08_Loops/) | `for`, `while`, `do-while`, retry pattern, `break` / `continue` |
| [chapter_09_Arrays](chapter_09_Arrays/) | Array creation, index access, `at()`, `push` / `pop` / `unshift` / `shift`, `splice`, `slice`, `concat`, search, iteration, sort |
| [chapter_10_Functions](chapter_10_Functions/) | Function basics, 4 types (return / parameters), template literals, function expressions, arrow functions, default parameters, rest / spread, scope, higher-order functions |
| [chapter_11_Strings](chapter_11_Strings/) | Quotes, template literals, `length`, `charAt`, search methods, `substring` vs `slice`, trim, string conversion, palindrome |
| [chapter_12_Objects](chapter_12_Objects/) | Objects, copy by reference, methods and `this`, destructuring, spread, `Object.keys` / `values` / `entries`, iteration, `dotenv` |
| [chapter_13_2D_Array](chapter_13_2D_Array/) | 2D arrays, rows and columns, nested loops, test-result matrix, star patterns |
| [chapter_14_CallBackFn](chapter_14_CallBackFn/) | Callbacks, synchronous vs asynchronous, `setTimeout`, callback hell |

### chapter_01_Basics

- `01_Basics.js` — Hello world and first variable
- `02_JS.js` — Block scope with `let`, `for` loop, function hoisting
- `03_JS_Verify_Setup.js` — Print OS platform and CPU architecture to verify Node install
- `04_HotCode.js` — Function called in a loop (hot code optimized by the engine)

### chapter_02_JavaScriptBasics

- `05_JSBasics.js` — Parts of a statement: identifier, literal, operator, `;`

### chapter_03_Identifier_Literals

- `06_Identifier_Rules.js` — Rules for valid identifiers
- `07_NamingConvention.js` — camelCase, PascalCase, and other conventions
- `08_comments.js` — Single-line and multi-line comments
- `Identifier_Rules.html` / `keywords.html` — Reference pages for identifier rules and reserved keywords
- `VSCode_Shortcuts.md` — VS Code keyboard shortcuts (Windows & Mac)

### chapter_04_Var_Let_Const_Scope

- `09_var_let_const.js` — Redeclaration and reassignment with `var`, `let`, `const`
- `10_function.js` — Defining and calling functions
- `11_var_explained.js` / `14_var_functionscope.js` — `var` is function-scoped
- `12_let_explained.js` / `15_let_block_scoped.js` — `let` is block-scoped
- `13_const_explianed.js` — `const` cannot be redeclared or reassigned
- `16_Hoisting.js` / `17_Hoisting_var_function.js` — `var` hoisting (initialized as `undefined`)
- `19_let_hoisting_block.js` / `20_let_const_var_hoisting.js` / `21_Jr_Qa.js` — `let` / `const` hoisting and the temporal dead zone

### chapter_05_Literal

- `22_Literals.js` — Literal types and `typeof`
- `23_nullVsUndefined.js` — Differences between `null` and `undefined`
- `24_null.js` — `typeof` of `null`, `undefined`, and empty string
- `25_Literal_Number.js` / `26_Literal_number_all.js` — Number literals: integer, float, exponential, hex, octal, binary, numeric separators, BigInt, `Infinity` / `NaN`, number limits
- `27_string_literal.js` — Single vs double quoted strings and escaping quotes
- `28_Template_Literal.js` — Template literals with `${}` for API URLs, locators, and logs
- `29_backtick_double_single.js` — Backtick vs single vs double quotes: interpolation, expressions, multi-line strings

### chapter_06_Operators

- `30_Assignment_Operator.js` — Assignment with `=`
- `31_Arithmetic_Operator.js` — `+`, `-`, `*`, `/`, `%`
- `32_Modulus.js` — Remainder with `%` and even/odd check
- `33_Exponential.js` — Exponentiation with `**`
- `34_Compound_Operator.js` — `+=`, `-=`, `*=`, `/=`, `%=`
- `35_Comparision_Operator.js` — `<`, `>=`, `<=`
- `36_Comparision_Strrict_Loose.js` / `37_Loose_Strict.js` — Loose (`==`, `!=`) vs strict (`===`, `!==`) equality, type coercion, `null` / `undefined`
- `38_Confusing_Cases.js` — `NaN`, `+0` / `-0`, array-to-primitive coercion gotchas
- `39_Logical_Operator.js` — `&&`, `||`, `!`
- `40_String_Concatenation_Operator.js` — String concatenation with `+=`
- `41_Ternary_Operator.js` — `condition ? a : b` (age check, status code PASS/FAIL, base URL by environment)
- `42_Typeof_Operator.js` — `typeof` on strings, numbers, booleans, `null`, `undefined`, arrays
- `43_Nullish_Operator.js` — Nullish coalescing `??` for default values
- `44_Pre_Increment_Decrement.js` — Pre-increment `++a` (increment, then use)
- `45_Post_Increment.js` — Post-increment `a++` (use, then increment)
- `46_IQ.js` / `47_IQ.js` — Interview questions on pre/post increment evaluation order
- `Task1.js` — Practice: mixed `++` / `--` expression

### chapter_07_ControlStatements

- `48_If_Else.js` — Basic `if` / `else` (voting age)
- `49_If_ElseIf_Else.js` / `57_Grade_Calculator.js` — `if` / `else if` / `else` chain for grades
- `50_Real_If_Else.js` — Nested `if` with login state and user role
- `51_API_If_Else.js` — Branch on API status code
- `52_IQ_If_Else.js` — Truthy and falsy values
- `53_Real_If_Else.js` — Login check combining `&&` with `if` / `else`
- `54_IQ.js` / `55_IQ.js` — Braceless `if` / `else`, `else` needs an `if`
- `56_Even_Odd.js` — Even/odd check with `%`
- `58_LeapYear.js` — Leap year rule using `&&` / `||`

### chapter_08_Loops

- `59_For_Loop.js` — `for` loop counting up and down, custom step
- `60_IQ.js` — `for` loop edge cases (never runs, infinite, `break`)
- `61_While.js` — `while` loop
- `62_Do_While.js` — `do-while` runs at least once, vs `while`
- `63_Do_Retry.js` — Retry pattern with `do-while`
- `64_IQ.js` / `65_IQ.js` — `while` vs `do-while` countdown questions
- `66_IQ.js` — `break` vs `continue`

### chapter_09_Arrays

- `67_Arrays.js` — Array literals, indexing, out-of-range `undefined`, mixed types
- `68_Create_Array.js` — Create arrays: literal, `new Array()`, `Array.of()`
- `69_Access_Array.js` — Access with `[]` and `at()` (negative index), update by index
- `70_Add_Remove_Array.js` — `push` / `pop` at the end, `unshift` / `shift` at the start
- `71_Splice.js` — `splice(start, deleteCount, ...items)` remove / replace / insert
- `72_Real_Example.js` — Browser list: add, remove, replace with `pop` / `push` / `splice`
- `73_Search_Array.js` — `includes`, `indexOf`, `lastIndexOf`, `find`, `findIndex`, `findLastIndex`
- `74_Iterate_Array.js` — Iterate with `for`, `for..of`, `for..in`, `forEach`
- `75_Transform_Array.js` — Transform arrays (`map` etc.)
- `76_Sort_Array.js` — Sort arrays
- `77_Slice_Array.js` — `slice(start, end)` copy a range, end excluded
- `78_SpliceVsSlice.js` — `splice` mutates, `slice` returns a copy
- `79_Array_concat.js` — Merge arrays with `concat()` and spread `...`
- `80_Array_Checking.js` — `Array.isArray`, `every`, `some`

### chapter_10_Functions

- `81_Functions.js` — Function basics
- `82_Type1_NoReturnType_NoParameters.js` — No return, no parameters
- `83_Type2_NoReturnType_WithParameters.js` — No return, with parameters
- `84_Type3_WithReturnType_NoParamters.js` — With return, no parameters
- `85_Type4_WithReturnType_WithParameters.js` — With return, with parameters
- `86_Template_Literal.js` — Template literals in functions
- `87_Function_Expression.js` — Function expressions
- `88_Arrow_Fn.js` — Arrow functions
- `89_Arrow_Function_MultipleLines.js` — Multi-line arrow functions
- `90_Default_Values_Fn.js` — Default parameter values
- `91_IQ.js`, `92_IQ.js` — Interview questions: `runTest` return values
- `93_WaysOfFn.js` — Normal fn vs function expression vs arrow fn
- `94_Rest_Parameter.js` — Rest parameter `...args`
- `95_Spread_Arguments.js` — Spread array into arguments
- `96_IQ.js` — Interview questions: implicit `undefined` return, hoisting
- `97_Scope_Fn.js` — Global vs local scope
- `98_Higher_Order_Fn.js` — Pass a function as an argument
- `NormalFnVsFnExpVsArrowFn.html` — Visual comparison of the three function styles

### chapter_11_Strings

- `99_String.js` — Quotes, template literals, multi-line strings, `String()`
- `100_String_Properties.js` — `length`, `charAt`, `charCodeAt`
- `101_Search_String.js` — `includes`, `startsWith`, `endsWith`, `indexOf`, `lastIndexOf`, `search`
- `102_SubString.js` — `substring` vs `slice` (negative index, swapped args)
- `103_Transform_String.js` — `trim`, `trimStart`, `trimEnd`
- `104_String_Conversion.js` — To/from string (`toString`, numeric conversion)
- `105_String_Methods_Cheatsheet.md` — String methods cheatsheet
- `Palindrome_String.js` — Palindrome check

### chapter_12_Objects

- `106_JS_Objects.js` — Object basics: dot vs bracket access, keys with spaces
- `107_JS_Copy_Ref.js` — Copy by reference vs primitives
- `108_Object_Real.js` — Real-world config object: add, check, `delete`
- `109_IQ.js` — Interview questions: property and dynamic access
- `110_FnInsideObject.js` — Methods inside objects, `this`
- `111_Prime.js` — Prime check as object method
- `112_Object_Destructuring.js` — Object destructuring
- `113_Spread_Objects.js` — Merge objects with spread `...`
- `114_ObjectClass.js` — `Object.keys`, `values`, `entries`
- `115_Iterate_Object.js` — Iterate objects: `for...of` on keys, `for...in`
- `116_Obj_Real.js` — Test config object reading retry count from `.env` with `dotenv` (needs `npm i dotenv`)
- `116_Obj_Real_Explanation.md` — `parseInt(process.env.RETRY_COUNT || '3', 10)` explained

### chapter_13_2D_Array

- `117_2D_Array.js` — 2D array basics: row/column count, nested `for` loop
- `118_2D_Array.js` — Print a grid with `process.stdout.write`, `for` vs `for...of`
- `119_Real_Ex.js` — Count total, passed and failed tests in a result matrix
- `120_2D_Array.js` — Row sums with `map` + `reduce`
- `121_TrianglePattern.js` — Triangle star pattern
- `122_ReverseTrianglePattern.js` — Reverse triangle star pattern
- `123_PyramidPattern.js` — Pyramid star pattern

### chapter_14_CallBackFn

- `124_CallBack.js` — Pass a function as callback
- `125_Playwright.js` — Callbacks in Playwright `test()`
- `126_Synchronous_CB.js` — Synchronous callback with `forEach`
- `127_Asynchronous_CB.js` — Asynchronous callback with `setTimeout`
- `128_Async_CB.js` — Multiple `setTimeout` execution order
- `129_CallBackHell.js` — Callback hell: login flow
- `130_CallBackHell.js` — Callback hell: online shopping order flow

## Running

```bash
node chapter_01_Basics/01_Basics.js
```
