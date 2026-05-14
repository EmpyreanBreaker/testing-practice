const { calculator, capitalize, reverseString } = require("./script");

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
