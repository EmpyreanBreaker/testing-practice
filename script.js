const capitalize = (value) => {
  if (!value) {
    return "";
  }
  return value[0].toUpperCase() + value.slice(1);
};

const reverseString = (value) => {
  return value.split("").reverse().join("");
};

const calculator = (a, b) => {
  const operations = {
    add: () => a + b,
    subtract: () => a - b,
    divide: () => a / b,
    multiply: () => a * b,
  };
  return operations;
};

module.exports = { capitalize, reverseString, calculator };
