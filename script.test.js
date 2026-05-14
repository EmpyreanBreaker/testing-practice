const {
  analyzeArray,
  caesarCipher,
  calculator,
  capitalize,
  reverseString,
} = require("./script");

// Capitalize
test("Capitalizes an empty string", () => {
  expect(capitalize("")).toBe("");
});

test("Capitalizes a single word", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("Capitalizes the first character of a string", () => {
  expect(capitalize("hello, world!")).toBe("Hello, world!");
});

// Reverse a string
test("Reverses an empty string", () => {
  expect(reverseString("")).toBe("");
});

test("Reverses a single string", () => {
  expect(reverseString("hello")).toBe("olleh");
});

test("Reverses a given string", () => {
  expect(reverseString("hello, lot")).toBe("tol ,olleh");
});

// Calculator
test("Calculates Addition", () => {
  expect(calculator(1, 2).add()).toBe(3);
});

test("Calculates Subtraction", () => {
  expect(calculator(1, 2).subtract()).toBe(-1);
});

test("Calculates Division", () => {
  expect(calculator(6, 2).divide()).toBe(3);
});

test("Calculates Multiplication", () => {
  expect(calculator(1, 2).multiply()).toBe(2);
});

// Caesar Cipher
test("Caesar cipher wraps from z to a", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("Caesar cipher preserves case", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("Caesar cipher preserves punctuation", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

// Analyhze Array
test("Analyze Array Average", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6]).average()).toBe(4);
});

test("Analyze Array Min", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6]).min()).toBe(1);
});

test("Analyze Array Max", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6]).max()).toBe(8);
});

test("Analyze Array Length", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6]).length()).toBe(6);
});
