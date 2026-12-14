// Day 6: JavaScript basics, loops, input/output aur OOP
// Is file ko chalane ke liye terminal mein likhein:
// node day6.js
                                
// const ki value dobara assign nahi hoti, jabke let ko update kar sakte hain.
const courseName = "JavaScript";  
let completedDays = 5;       
completedDays = completedDays + 1;   
console.log("Course:", courseName, "| Completed days:", completedDays);
                                      
// JavaScript ke basic data types ki kuch misaalein.
const learnerName = "Subhan"; // String
const learnerAge = 20; // Number
const isLearning = true; // Boolean
let futureTopic; // undefined: abhi value nahi di gayi
const emptyValue = null; // null: jaan boojh kar khaali value
console.log("Types:", typeof learnerName, typeof learnerAge, typeof isLearning);
console.log("Empty values:", futureTopic, emptyValue);

// Arithmetic, comparison aur logical operators ki misaalein.
const firstNumber = 12;
const secondNumber = 5;
console.log("Addition:", firstNumber + secondNumber);
console.log("Subtraction:", firstNumber - secondNumber);
console.log("Multiplication:", firstNumber * secondNumber);
console.log("Division:", firstNumber / secondNumber);
console.log("Remainder:", firstNumber % secondNumber);
console.log("Is first number bigger?", firstNumber > secondNumber);
console.log("Both numbers positive?", firstNumber > 0 && secondNumber > 0);

// if/else condition ke mutabiq alag code chalata hai.
const marks = 78;
if (marks >= 80) {
  console.log("Grade: A");
} else if (marks >= 60) {
  console.log("Grade: B");
} else {
  console.log("Grade: Practice more");
}

// switch ek value ke mukhtalif possible cases check karta hai.
const dayNumber = 6;
switch (dayNumber) {
  case 6:
    console.log("Today we are learning JavaScript.");
    break;
  case 7:
    console.log("Revision day.");
    break;
  default:
    console.log("Keep practicing every day.");
}

// for loop ko tab use karte hain jab repeat ki tadaad maloom ho.
for (let count = 1; count <= 3; count++) {
  console.log("For loop count:", count);
}

// while loop tab tak chalta hai jab tak uski condition true ho.
let whileCount = 1;
while (whileCount <= 2) {
  console.log("While loop count:", whileCount);
  whileCount++;
}

// do/while pehle code chalata hai, phir condition check karta hai.
let doCount = 1;
do {
  console.log("Do/while count:", doCount);
  doCount++;
} while (doCount <= 2);

// Array values ko for...of se seedha ek ek karke read kar sakte hain.
const fruits = ["apple", "banana", "mango"];
for (const fruit of fruits) {
  console.log("Fruit:", fruit);
}

// Function ek naam wala reusable code block hota hai.
function addNumbers(a, b) {
  return a + b;
}
console.log("Function result:", addNumbers(4, 6));

// Arrow function chhote functions likhne ka ek aur tareeqa hai.
const doubleNumber = (number) => number * 2;
console.log("Arrow function result:", doubleNumber(7));

// Array mein kai values hoti hain; push() se nayi value add hoti hai.
const scores = [70, 85, 90];
scores.push(95);
console.log("Scores:", scores);
console.log("First score:", scores[0]);
console.log("Scores with bonus:", scores.map((score) => score + 5));

// Object related values ko key aur value ki shakal mein rakhta hai.
const learner = {
  name: "Subhan",
  topic: "JavaScript",
  introduce() {
    return `${this.name} is learning ${this.topic}.`;
  },
};
console.log("Object example:", learner.introduce());

// Class object banane ka naqsha hai; constructor object ki shuruati values set karta hai.
class Person {
  constructor(name) {
    this.name = name;
  }

  introduce() {
    return `My name is ${this.name}.`;
  }
}

// Student, Person se inherit karta hai aur apna extra topic bhi rakhta hai.
class Student extends Person {
  constructor(name, topic) {
    super(name); // super parent class ka constructor chalata hai.
    this.topic = topic;
  }

  introduce() {
    return `${super.introduce()} I am learning ${this.topic}.`;
  }
}

const student = new Student("Ayesha", "JavaScript");
console.log("Inheritance and method overriding:", student.introduce());

// #balance private property hai; class ke bahar isay seedha access nahi kar sakte.
class BankAccount {
  #balance = 0;

  deposit(amount) {
    if (amount <= 0) {
      console.log("Deposit amount must be positive.");
      return;
    }
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount();
account.deposit(500);
console.log("Encapsulated account balance:", account.getBalance());

// JavaScript mein abstract class ka built-in keyword nahi; base method se contract dikhaya hai.
class Shape {
  area() {
    throw new Error("Har shape ko apna area method dena hoga.");
  }
}

// Circle apne tareeqe se area() implement karta hai: ye method overriding hai.
class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius ** 2;
  }
}

const shapes = [new Circle(3)];
for (const shape of shapes) {
  console.log("Shape area (polymorphism):", shape.area().toFixed(2));
}

// Node.js ka readline user se terminal mein input lene ke liye use hota hai.
const readline = require("node:readline/promises");
const { stdin, stdout } = require("node:process");

async function askLearner() {
  const terminal = readline.createInterface({ input: stdin, output: stdout });

  try {
    const nameInput = await terminal.question("Apna naam likhein: ");
    const ageInput = await terminal.question("Apni umar likhein: ");
    const age = Number(ageInput);

    console.log(`Hello, ${nameInput.trim() || "learner"}!`);
    if (Number.isFinite(age) && age > 0) {
      console.log(`Aap ki umar ${age} saal hai.`);
    } else {
      console.log("Umar number mein likhein, misaal ke taur par 20.");
    }
  } finally {
    terminal.close();
  }
}

// Input prompts ka wait karte hain; error aaye to terminal mein saaf nazar aayega.
askLearner().catch((error) => {
  console.error("Input lene mein masla hua:", error);
  process.exitCode = 1;
});
