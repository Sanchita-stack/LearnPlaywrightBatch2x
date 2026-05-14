// Naming convention examples in JavaScript

// 1. camelCase (recommended for variables and functions)
const studentName = "Sanchita";
const totalScore = 95;
function calculateAverageScore(score1, score2) {
  return (score1 + score2) / 2;
}

// 2. PascalCase (recommended for constructor functions and classes)
class StudentRecord {
  constructor(name, score) {
    this.name = name;
    this.score = score;
  }

  getSummary() {
    return `${this.name} scored ${this.score}`;
  }
}

// 3. snake_case (common in some languages and config names)
const student_age = 22;
const max_score_allowed = 100;

// 4. CONSTANT_CASE (used for constants that do not change)
const MAX_LOGIN_ATTEMPTS = 5;
const API_BASE_URL = "https://example.com/api";

// 5. kebab-case is not valid for JavaScript variable names,
// but it is often used in file names, CSS classes, and URLs.
const exampleFileName = "user-profile.js";
const cssClassName = "user-profile-card";

// Other naming conventions to know:
// - lowercase: often used for package names, module file names, and URLs.
// - UpperCamelCase / PascalCase: used for class names, constructor functions, and React components.
// - SCREAMING_SNAKE_CASE: used for environment variables and constants that should not change.
// - snake_case: valid in JS, but most JS code prefers camelCase for variables and functions.
// - kebab-case: valid in file names and CSS classes, but not as a JS identifier.
// - Hungarian notation: prefixes indicate type or purpose, but it is not recommended in modern JS.
//   Example: `strUserName`, `numAttempts`, `isActive`.

// Hungarian notation example (not recommended for modern JS):
const strUserName = "Sanchita";   // str prefix for string
const numAttempts = 3;             // num prefix for number
const isActive = true;             // is prefix for boolean

console.log("Hungarian notation example:", strUserName, numAttempts, isActive);

// Example usage of each style in simple output
console.log("camelCase:", studentName, totalScore, calculateAverageScore(90, 100));
console.log("PascalCase:", new StudentRecord("Amit", 88).getSummary());
console.log("snake_case:", student_age, max_score_allowed);
console.log("CONSTANT_CASE:", MAX_LOGIN_ATTEMPTS, API_BASE_URL);
console.log("kebab-case example values:", exampleFileName, cssClassName);
