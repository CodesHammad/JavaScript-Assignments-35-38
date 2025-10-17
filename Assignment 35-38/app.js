// Q1
// function time() {
//  var date = new Date();
//  console.log(date);
// }
// time();


// Q2
// function name(firstName, lastName) {
//   var fullName = firstName + " " + lastName;
//   return fullName;
// }
// console.log(name("Muhammad", "Hammad")) ;

// Q3
// function addNumbers() {
//   var num = parseInt(prompt("Enter first number:"));
//   var num2 = parseInt(prompt("Enter second number:"));
//   console.log(num + num2);
// }
// addNumbers();

// Q4
// function calculate(num1, num2, operator) {
// return eval(num1 + operator + num2);
// }
// console.log(calculate(10, 2, '+'));


// Q5
// function square(num) {
//   return num * num;
// }
// console.log(square(9));

// Q6
// function factorial(num) {
//   var fact = 1;
//   for (var i = 1; i <= num; i++) {
//     fact = fact * i;
//   }
//   return fact;
// }
// console.log(factorial(5));

// Q7
// function numbers(start, end) {
//   for (var i = start; i <= end; i++) {
//     console.log(i);
//   }
// }
// numbers(1,10);


// Q8
// function calculateHypotenuse() {
//   let base = parseFloat(prompt("Enter the base of the triangle:"));
//   let perpendicular = parseFloat(prompt("Enter the perpendicular of the triangle:"));

//   function square(num) {
//     return num * num;
//   }
//   var hypotenuse = square(base) + square(perpendicular);
//   let hypotenusesquare = Math.sqrt(hypotenuse);
//   console.log(hypotenusesquare);
// }
// calculateHypotenuse();


// Q9
// function calculateArea(width, height) {
//   var area = width * height;
//   return area;
// }
// console.log(calculateArea(8,9));

// Q10
// function palindrome() {
//     let word = prompt("Enter a word");
//     let reverse = "";
//     for (let i = word.length - 1; i >= 0; i--) {
//         reverse += word[i];
//     }
//     if (word === reverse) {
//         document.write("The word is a palindrome: " + word);
//     } else {
//         document.write("The word is not a palindrome: " + word);
//     }
// }
// palindrome();


// Q11
// function titleCase() {
//   var sentence = prompt("Enter a sentence");
//   var word = sentence.split(" ");
//   for (var i=0; i<word.length; i++) {
//     word[i] = word[i].charAt(0).toUpperCase() + word[i].slice(1).toLowerCase();
//   }
//   return word.join(" ");
// }
// console.log(titleCase());


// Q12
// function longestWord() {
//   var sentence = prompt("Enter a sentence");
//   var words = sentence.split(" ");
//   var longest = "";
//   for (var i = 0; i < words.length; i++) {
//     if (words[i].length > longest.length) {
//       longest = words[i];
//     }
//   }
//   return longest;
// }
// console.log(longestWord());


// Q13
// function countLetter(str, letter) {
//     let count = 0;

//     // Loop string ke har character par
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === letter) {
//             count++;
//         }
//     }

//     return count;
// }
// let userString = prompt("Enter a string:");
// let userLetter = prompt("Enter the letter to count:");
// let result = countLetter(userString, userLetter);
// document.write("The letter '" + userLetter + "' appears " + result + " times in the string '" + userString + "'.");



// Q14
// function calaCircumfernce() {
//     let radius = parseFloat(prompt("Enter the radius of the circle:"));
//     let circumference = 2 * Math.PI * radius;
//     console.log(circumference);
// } 
// function calcArea() {
//     let radius = parseFloat(prompt("Enter the radius of the circle:"));
//     let area = Math.PI * radius * radius;
//     console.log(area);
// }
// calaCircumfernce();
// calcArea();