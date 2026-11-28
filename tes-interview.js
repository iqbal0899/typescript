
// Mencari bilangan genap atau ganjil
// function checkNumber(number) {
//   if (number % 2 === 0) {
//     return "Genap";
//   }

//   return "Ganjil";
// }

// console.log(checkNumber(10));


//menghitung jumlah angka dalam array
// function sumArray(numbers) {
//   let total = 0;

//   for (let i = 0; i < numbers.length; i++) {
//     total += numbers[i];
//   }

//   return total;
// }

// console.log(sumArray([10, 20, 30, 40]));

// function fizzBuzz(n) {
//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//       console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//       console.log("Fizz");
//     } else if (i % 5 === 0) {
//       console.log("Buzz");
//     } else {
//       console.log(i);
//     }
//   }
// }
// fizzBuzz(15);

// const products = [
//   { name: "Laptop", category: "Elektronik" },
//   { name: "Mouse", category: "Elektronik" },
//   { name: "Buku", category: "ATK" },
//   { name: "Pensil", category: "ATK" }
// ];

// function filterGroup(products){
//     return products.reduce((result, product) => {
//         const category = product.category;
//         if (!result[category]) {
//             result[category] = [];
//         }
//         result[category].push(product);
//         return result;
//     }, {});
// }

// console.log(filterGroup(products));



// function secondMax(arr) {
//     let max = -Infinity;
//     let secondMax = -Infinity;

//     for (let angka of arr){
//         if (angka > max) {
//             secondMax = max;
//             max =  angka;
//         }else if (angka > secondMax && angka < max) {
//             secondMax = angka;
//         }
//     }
//     return secondMax === -Infinity ? null : secondMax;
// }

// console.log(secondMax([10, 5, 30, 20, 30, 8]));
// console.log(secondMax([5, 5, 5]));
// console.log(secondMax([1, 2]));
// console.log(secondMax([10, 10, 8]));
// console.log(secondMax([-5, -2, -10]));


// function duplicateAngka(arr) {
//   let angkaSet = new Set();
//   let duplicateSet = new Set();

//   for (let angka of arr) {
//     if (angkaSet.has(angka)) {
//       duplicateSet.add(angka);
//     } else {
//       angkaSet.add(angka);
//     }
//   }

//   return { uniqueAngka: [...angkaSet], duplicateAngka: [...duplicateSet] };
// }

// console.log(duplicateAngka([1, 2, 3, 2, 4, 1, 5, 3]));


// function isPalindrome(str) {
//     const cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");
//     let left = 0;
//     let right = cleanedStr.length - 1;

//     while (left < right) {
//         if (cleanedStr[left] !== cleanedStr[right]) {
//             return false;
//         }
//         left++;
//         right--;
//     }
//     return true;
// }

// console.log(isPalindrome("Katak"));
// console.log(isPalindrome("malam"));
// console.log(isPalindrome("mobil"));
// console.log(isPalindrome("level"));
// console.log(isPalindrome("javascript"));

// function twoSum() {
//     const numbers =  [2, 7, 11, 15];
//     const target = 9;
//     const numMap = new Map();

//     for (let i = 0; i < numbers.length; i++) {
//         const complement = target - numbers[i];
//         if (numMap.has(complement)) {
//             return [numMap.get(complement), i];
//         }
//         numMap.set(numbers[i], i);
//     }
//     return null;
// }
// console.log(twoSum());


// function charFrequency(str) {
//     const frequency = {};

//     for (let char of str) {
//         frequency[char] = (frequency[char] || 0) + 1;
//     }
//     return frequency;
// }

// console.log(charFrequency("javascript"));

// function piramida(n) {
//     for (let i = 1; i <= n; i++) {
//         let row = "";
//         for (let j = 1; j <= n - i; j++){
//             row += " ";
//         }
//         for (let k = 1; k <= (2 * i -1); k++){
//             row += "*";
//         }
//         console.log(row);
//     }
// }

// return piramida(5);


// function piramidaTerbalik(n) {
//     for (let i = n; i >= 1; i--) {
//         let row = "";
        
//         for (let j = 1; j <= n - i; j++){
//             row += " ";
//         }
//         for (let k = 1; k <= (2 * i - 1); k++){
//             row += "* ";
//         }
//         console.log(row);
//     }
// }

// return piramidaTerbalik(10);

// function diamond(n) {
//     for (let i = 1; i <= n; i++) {
//         let row = "";
//         for (let j = 1; j <= n - i; j++){
//             row += " ";
//         }
//         for (let k = 1; k <= (2 * i - 1); k++){
//             row += "*";
//         }
//         console.log(row);
//         }
    
//     for (let i = n - 1; i >= 1; i--) {
//         let row = "";
//         for (let j = 1; j <= n - i; j++){
//             row += " ";
//         }
//         for (let k = 1; k <= (2 * i - 1); k++){
//             row += "*";
//         }
//         console.log(row);
//     }
// }

// return diamond(5);

