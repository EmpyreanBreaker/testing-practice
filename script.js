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

const caesarCipher = (value, shift) => {
  if (!value) {
    return "";
  }

  return value
    .split("")
    .map((char) => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base = isUpperCase ? 65 : 97;
        return String.fromCharCode(((code - base + shift) % 26) + base);
      }
      return char;
    })
    .join("");
};

const analyzeArray = (arr) => {
  const operations = {
    average: () => {
      let sum = 0;
      arr.forEach((num) => (sum += num));
      return sum / operations.length();
    },
    min: () => {
      let min = arr[0];
      arr.forEach((num) => {
        if (num < min) {
          min = num;
        }
      });
      return min;
    },
    max: () => {
      let max = arr[0];
      arr.forEach((num) => {
        if (num > max) {
          max = num;
        }
      });
      return max;
    },
    length: () => arr.length,
  };
  return operations;
};

module.exports = {
  analyzeArray,
  caesarCipher,
  calculator,
  capitalize,
  reverseString,
};
