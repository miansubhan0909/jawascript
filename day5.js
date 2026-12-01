// Day 5: Strings aur String Methods
// Is file ko run karne ke liye terminal mein likhein:
// node day5.js

const firstName = "Subhan";
const lastName = "Ali";

// String length
console.log("Name length:", firstName.length);

// Strings ko join karna
const fullName = firstName + " " + lastName;
console.log("Full name:", fullName);

// Template literals
console.log(`Hello, my name is ${fullName}.`);

// Common string methods
const message = "  JavaScript is Fun  ";
console.log("Uppercase:", message.toUpperCase());
console.log("Lowercase:", message.toLowerCase());
console.log("Trim:", message.trim());
console.log("Length after trim:", message.trim().length);

// Search aur replace
console.log("Index of 'Script':", message.indexOf("Script"));
console.log("Includes 'Fun':", message.includes("Fun"));
console.log("Replace:", message.replace("Fun", "Easy"));

// String slicing
const language = "JavaScript";
console.log("Slice:", language.slice(0, 4));
console.log("Substring:", language.substring(4, 10));

// Character access
console.log("First character:", language.charAt(0));
console.log("Character code:", language.charCodeAt(0));

// Split aur join
const words = "apple,banana,mango".split(",");
console.log("Words:", words);
console.log("Joined words:", words.join(" - "));

// Complete coding practice
const practiceText = "Learning JavaScript every day";
console.log("Original:", practiceText);
console.log("Capital:", practiceText.toUpperCase());
console.log("Small:", practiceText.toLowerCase());
console.log("Has JavaScript:", practiceText.includes("JavaScript"));
console.log("Replace:", practiceText.replace("Learning", "Practicing"));
console.log("Words array:", practiceText.split(" "));
