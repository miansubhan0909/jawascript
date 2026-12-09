// Day 5: Strings aur String Methods
// Is file ko run karne ke liye terminal mein likhein:
// node day5.js

// Pehle naam store karne ke liye firstName variable banaya gaya hai.
const firstName = "Subhan";
// Akhari naam store karne ke liye lastName variable banaya gaya hai.
const lastName = "Ali";

// is se firstName ki characters ki total length console par print hoti hai.
console.log("Name length:", firstName.length);

// Do strings ko ek space ke saath join kar ke fullName banaya gaya hai.
const fullName = firstName + " " + lastName;
// Complete full name console par print hota hai.
console.log("Full name:", fullName);

// Template literal se fullName ko ek greeting sentence mein add kiya gaya hai.
console.log(`Hello, my name is ${fullName}.`);

// String method examples ke liye message mein extra spaces ke saath text store hai.
const message = "  JavaScript is Fun  ";
// toUpperCase() poore text ko capital letters mein convert karta hai.
console.log("Uppercase:", message.toUpperCase());
// toLowerCase() poore text ko small letters mein convert karta hai.
console.log("Lowercase:", message.toLowerCase());
// trim() string ke shuru aur aakhir ke extra spaces hata deta hai.
console.log("Trim:", message.trim());
// trim ki hui string ki length console par print hoti hai.
console.log("Length after trim:", message.trim().length);

// indexOf() batata hai ke "Script" text kis position par start hota hai.
console.log("Index of 'Script':", message.indexOf("Script"));
// includes() check karta hai ke string mein "Fun" maujood hai ya nahi.
console.log("Includes 'Fun':", message.includes("Fun"));
// replace() pehla "Fun" word dhoond kar "Easy" se badal deta hai.
console.log("Replace:", message.replace("Fun", "Easy"));

// Language naam ko string slicing examples ke liye store kiya gaya hai.
const language = "JavaScript";
// slice(0, 4) first character se fourth character tak text return karta hai.
console.log("Slice:", language.slice(0, 4));
// substring(4, 10) index 4 se 9 tak ke characters return karta hai.
console.log("Substring:", language.substring(4, 10));

// charAt(0) string ka pehla character return karta hai.
console.log("First character:", language.charAt(0));
// charCodeAt(0) pehle character ka Unicode value return karta hai.
console.log("Character code:", language.charCodeAt(0));

// split() comma par text ko tod kar words ki array bana deta hai.
const words = "apple,banana,mango".split(",");
// Array ke tamam words console par print kiye ja rahe hain.
console.log("Words:", words);
// join() array ke elements ko " - " separator ke saath string banata hai.
console.log("Joined words:", words.join(" - "));

// Practice ke liye ek complete JavaScript-related sentence store hai.
const practiceText = "Learning JavaScript every day";
// Practice string ko asli form mein print kiya jata hai.
console.log("Original:", practiceText);
// Practice string ko poori tarah capital letters mein print kiya jata hai.
console.log("Capital:", practiceText.toUpperCase());
// Practice string ko poori tarah small letters mein print kiya jata hai.
console.log("Small:", practiceText.toLowerCase());
// Practice string mein "JavaScript" maujood hai ya nahi, check aur print hota hai.
console.log("Has JavaScript:", practiceText.includes("JavaScript"));
// "Learning" word ko "Practicing" se replace karke print kiya jata hai.
console.log("Replace:", practiceText.replace("Learning", "Practicing"));
// split() sentence ke har word ko alag array element bana deta hai.
console.log("Words array:", practiceText.split(" "));
    