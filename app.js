// Question No 1
// const studentName = "Ali Khan";
// const totalSubjects = 5;
// const totalMarksPerSubject = 100;

// let english = 85;
// let math = 90;
// let science = 78;
// let computer = 88;
// let urdu = 80;

// let obtainedMarks = english + math + science + computer + urdu;

// const totalMarks = totalSubjects * totalMarksPerSubject;

// let percentage = (obtainedMarks / totalMarks) * 100;

// let grade;

// if (percentage >= 80) {
//     grade = "A+";
// } else if (percentage >= 70) {
//     grade = "A";
// } else if (percentage >= 60) {
//     grade = "B";
// } else if (percentage >= 50) {
//     grade = "C";
// } else {
//     grade = "Fail";
// }

// document.write(`
// <h1>Student Mark Sheet</h1> <hr>
// <p><strong>Student Name:</strong> ${studentName}</p>
// <p><strong>English:</strong> ${english}</p>
// <p><strong>Math:</strong> ${math}</p>
// <p><strong>Science:</strong> ${science}</p>
// <p><strong>Computer:</strong> ${computer}</p>
// <p><strong>Urdu:</strong> ${urdu}</p> <hr>
// <p><strong>Total Marks:</strong> ${totalMarks}</p>
// <p><strong>Obtained Marks:</strong> ${obtainedMarks}</p>
// <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
// <p><strong>Grade:</strong> ${grade}</p>
// `);

// Question No 3

// function reverseArray(arr) {

//     let start = 0;
//     let end = arr.length - 1;

//     while (start < end) {

//         let temp = arr[start];
//         arr[start] = arr[end];
//         arr[end] = temp;

//         start++;
//         end--;
//     }

//     return arr;
// }

// let numbers = [1, 2, 3, 4, 5];

// console.log("Original Array:", numbers);

// reverseArray(numbers);

// console.log("Reversed Array:", numbers);

// Question No 4

// function mergeArrays(arr1, arr2) {

//     let mergedArray = [];

//     for (let i = 0; i < arr1.length; i++) {
//         mergedArray[mergedArray.length] = arr1[i];
//     }

//     for (let j = 0; j < arr2.length; j++) {
//         mergedArray[mergedArray.length] = arr2[j];
//     }

//     return mergedArray;
// }

// let array1 = [1, 2, 3];
// let array2 = [4, 5, 6];

// let result = mergeArrays(array1, array2);

// console.log("Merged Array:", result);

// Question No 5

// function reverseWords(sentence) {

//     let words = sentence.split(" ");
//     let reversedSentence = "";

//     for (let i = words.length - 1; i >= 0; i--) {

//         reversedSentence += words[i];

//         if (i !== 0) {
//             reversedSentence += " ";
//         }
//     }

//     return reversedSentence;
// }

// let input = "hello world";

// let output = reverseWords(input);

// console.log(output);

// Question No 6


// console.log(a);

// var a = 10;

// console.log(a);

// console.log(b); 

// let b = 20;

// sayHello();

// function sayHello() {
//     console.log("Hello");
// }

// Question No 7

// function loginUser() {

//     let isLoggedIn = true;

//     if (isLoggedIn) {
//         console.log("Welcome User");
//     } else {
//         console.log("Please login first");
//     }
// }

// loginUser();

// Question No 8

// function generateEmail(type, userName, details = {}) {

//     if (type === "welcome") {

//         return `
// Hello ${userName},

// Welcome to our website 🎉

// We are excited to have you with us.

// Regards,
// Team ABC
// `;

//     } else if (type === "order") {

//         return `
// Hello ${userName},

// Your order has been confirmed ✅

// Order ID: ${details.orderId}
// Product: ${details.product}
// Price: ${details.price}

// Thank you for shopping with us.

// Regards,
// Team ABC
// `;

//     } else if (type === "reset") {

//         return `
// Hello ${userName},

// You requested a password reset.

// Reset Link:
// ${details.link}

// Regards,
// Team ABC
// `;

//     } else {

//         return "Invalid email type";

//     }
// }


// // Welcome Email
// console.log(
//     generateEmail("welcome", "Hammad")
// );


// // Order Confirmation Email
// console.log(
//     generateEmail("order", "Ali", {
//         orderId: 101,
//         product: "Laptop",
//         price: "Rs. 120000"
//     })
// );


// // Password Reset Email
// console.log(
//     generateEmail("reset", "Sara", {
//         link: "https://example.com/reset"
//     })
// );


// Question No 9

// function createMessage(name, product) {
//     return `Hello ${name}, your order for ${product} has been confirmed.`;
// }

// let messages = [];

// for (let i = 0; i < 10000; i++) {

//     messages.push(
//         createMessage("Hammad", "Laptop")
//     );
// }

// console.log(messages.join("\n"));