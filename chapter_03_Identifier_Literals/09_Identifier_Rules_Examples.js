// JavaScript Identifier Rules:
// 1. Identifiers must start with a letter, underscore (_), or dollar sign ($).
// 2. After the first character, identifiers may include letters, digits, underscores, or dollar signs.
// 3. Identifiers are case-sensitive: studentName and studentname are different.
// 4. Reserved words (like `let`, `class`, `function`, `const`) cannot be used as identifiers.
// 5. Avoid starting identifiers with a digit and avoid using special characters like hyphens.
// 6. Use naming conventions to improve readability and consistency.
// Identifier rule examples in JavaScript

// 1. Valid identifiers start with a letter, underscore (_), or dollar sign ($).
const userName = "Sanchita";    // valid
const _pageCount = 12;           // valid
const $totalPrice = 49.99;       // valid

// Invalid examples for rule 1 (uncommenting these will cause syntax errors):
// const 1stUser = "Amit";      // invalid because it starts with a digit
// const user-name = "Riya";    // invalid because hyphen is not allowed
// const %discount = 10;          // invalid because % is not allowed

// 2. After the first character, identifiers may include letters, digits, underscores, or dollar signs.
const student1 = "Amit";        // valid: letter then digit
const score_2 = 88;             // valid: underscore after first character
const price$100 = 100.0;        // valid: dollar sign after first character

// Invalid examples for rule 2:
// const user@name = "Tom";     // invalid because @ is not allowed
// const total% = 50;            // invalid because % is not allowed

// 3. Identifiers are case-sensitive.
const score = 80;
const Score = 90;
const SCORE = 100;
console.log("score:", score, "Score:", Score, "SCORE:", SCORE);

// 4. Reserved words cannot be used as identifiers.
// The following are invalid if uncommented:
// const let = 10;
// const function = "oops";
// const class = "error";

// Valid alternatives:
const letValue = 10;
const functionName = "oops";
const classType = "error";

// 5. Identifiers cannot start with a digit.
// Invalid example:
// const 1stPlace = "winner";

// Valid alternative:
const firstPlace = "winner";

// 6. Hyphens are not allowed in JavaScript identifiers.
// Invalid example:
// const user-name = "Sanchita";

// Valid alternatives:
const userNameHyphenFixed = "Sanchita";
const user_name = "Sanchita";

// Example of good identifier usage
const firstName = "Riya";          // camelCase for variable
function calculateTotal(amount, taxRate) {
  return amount + amount * taxRate;
}
class UserProfile {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}

console.log("Valid identifiers:", userName, _pageCount, $totalPrice);
console.log("Student values:", student1, score_2, price$100);
console.log("Reserved word alternatives:", letValue, functionName, classType);
console.log("Numeric-start alternative:", firstPlace);
console.log("Hyphen-safe identifiers:", userNameHyphenFixed, user_name);
console.log("Function result:", calculateTotal(100, 0.05));
console.log("Class instance:", new UserProfile("Riya", 24));
