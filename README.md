# Testing Practice

A collection of utility functions built with test-driven development, based on [The Odin Project's Testing Practice lesson](https://www.theodinproject.com/lessons/node-path-javascript-testing-practice).

## What I Built

I implemented five functions with comprehensive test coverage, practicing the discipline of writing tests before implementation.

### `capitalize()`

Capitalizes the first character of a string. Handles edge cases like empty strings.

```javascript
capitalize("hello"); // "Hello"
capitalize(""); // ""
```

### `reverseString()`

Reverses a string by splitting into characters, reversing the array, and rejoining.

```javascript
reverseString("hello"); // "olleh"
reverseString("hello, lot"); // "tol ,olleh"
```

### `calculator()`

An object with chainable methods for basic arithmetic operations. Returns an operations object with `add()`, `subtract()`, `divide()`, and `multiply()` methods.

```javascript
calculator(1, 2).add(); // 3
calculator(1, 2).subtract(); // -1
calculator(6, 2).divide(); // 3
calculator(1, 2).multiply(); // 2
```

### `caesarCipher()`

A cipher that shifts letters by a given amount while preserving case and non-alphabetic characters. Wraps around from z to a.

```javascript
caesarCipher("xyz", 3); // "abc"
caesarCipher("HeLLo", 3); // "KhOOr"
caesarCipher("Hello, World!", 3); // "Khoor, Zruog!"
```

The implementation handles:

- **Wrapping**: z→a and Z→A
- **Case preservation**: uppercase stays uppercase, lowercase stays lowercase
- **Punctuation**: spaces, punctuation, and other non-alphabetic characters remain unchanged

### `analyzeArray()`

Analyzes an array of numbers and returns an object with methods to calculate statistics.

```javascript
const object = analyzeArray([1, 8, 3, 4, 2, 6]);

object.average(); // 4
object.min(); // 1
object.max(); // 8
object.length(); // 6
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the test suite:

```bash
npm test
```

## Tech Stack

- **Jest** for test framework and assertions
- **Node.js** for runtime
