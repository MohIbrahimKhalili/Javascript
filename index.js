
//Question 1
// Function to reverse the digits of a number
// function reverseNumber(num){
//     return parseFloat(num.toString().split('').reverse().join(''));
// }

// console.log(reverseNumber(12345)); // Output: 54321


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 2
// Function to check if a string is a palindrome
// function isPalindrome(str){
//     const cleanedStr = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
//     const reversedStr = cleanedStr.split('').reverse().join('');
//     return cleanedStr === reversedStr;
// }
// console.log(isPalindrome("racecar"));
// console.log(isPalindrome("hello")); 


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 3
// Function to generate all combinations of a string
// function stringCombinations(str){
//     const result = [];       
//     const generate = (prefix, remaining) => {
//         for(let i = 0; i < remaining.length; i++){
//             result.push(prefix + remaining[i]);
//             generate(prefix + remaining[i], remaining.slice(i + 1)); 
//         }
//     };
//     generate('', str);
//     return result;
// }
// console.log(stringCombinations("abc")); // Output: ["a", "ab", "abc", "ac", "b", "bc", "c"]

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 4
// Function to sort the characters of a string in alphabetical order
// function sortString(str){
//     return str.split('').sort().join('');
// }
// console.log(sortString("javascript"));  


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 5
 //Write a JavaScript function that accepts a string as a parameter and converts the first letter
// of each word of the string in upper case.
// function capitalizeWords(str){
//     return str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
// }
// console.log(capitalizeWords("welcome to the antra.inc")); 


///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 6
// Function to find the longest word in a string
// function longestWord(str){
//     const words = str.split(' ');    
//     let longest = '';
//     for(const word of words){
//         if(word.length > longest.length){
//             longest = word;
//         }
//     }
//     return longest;
// }
// console.log(longestWord("Welcome to the Antra.Inc")); 

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 7
// Function to count the number of vowels in a string
// function countVowels(str){
//     const matches = str.match(/[aeiou]/gi);
//     return matches ? matches.length : 0;
// }
// console.log(countVowels("Hello World")); // Output: 3

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 8
// Function to check if a number is prime
// function isPrime(num){   
//     if(num <= 1) return false;
//     for(let i = 2; i <= Math.sqrt(num); i++){
//         if(num % i === 0) return false;  

//     }
//     return true;
// }
// console.log(isPrime(7)); // Output: true
// console.log(isPrime(10)); // Output: false   

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 9
// Write a JavaScript function which accepts an argument and returns the type.
// function checkType(arg){
//     return typeof arg;
// }        
// console.log(checkType(42)); // Output: "number"
// console.log(checkType("Hello")); // Output: "string"
// console.log(checkType(true)); // Output: "boolean"

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 10
// Write a JavaScript function which returns the n rows by n columns identity matrix
// function identityMatrix(n){
//     const matrix = [];      
//     for(let i = 0; i < n; i++){
//         matrix[i] = [];
//         for(let j = 0; j < n; j++){
//             matrix[i][j] = (i === j) ? 1 : 0;
//         }
//     }   
//     return matrix;
// }
// console.log(identityMatrix(3)); 


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 11
// Write a JavaScript function which will take an array of numbers stored and find the second lowest and second greatest numbers, respectively.
// function secondLowestGreatest(arr){
//     const uniqueSorted = Array.from(new Set(arr)).sort((a, b) => a - b); 
//     return {
//         secondLowest: uniqueSorted[1],
//         secondGreatest: uniqueSorted[uniqueSorted.length - 2]
//     };

// }
// console.log(secondLowestGreatest([1, 2, 3, 4, 5]));

//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 12
// Write a JavaScript function which says whether a number is perfect.
// According to Wikipedia: In number theory, a perfect number is a positive integer that is equal
// to the sum of its proper positive divisors, that is, the sum of its positive divisors excluding the
// number itself (also known as its aliquot sum). Equivalently, a perfect number is a number that is
// half the sum of all of its positive divisors (including itself).
// Example: The first perfect number is 6, because 1, 2, and 3 are its proper positive divisors, and
// 1 + 2 + 3 = 6. Equivalently, the number 6 is equal to half the sum of all its positive divisors: ( 1
// + 2 + 3 + 6 ) / 2 = 6. The next perfect number is 28 = 1 + 2 + 4 + 7 + 14. This is followed by
// the perfect numbers 496 and 8128.
// function isPerfectNumber(num){
//     if(num <= 1) return false;    
//     let sum = 0; 
//     for(let i = 1; i <= num / 2; i++){
//         if(num % i === 0){
//             sum += i;

//         }
//     }
//     return sum === num;
// }
// console.log(isPerfectNumber(6)); 
// console.log(isPerfectNumber(5)); 

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 13
// Write a JavaScript function to compute the factors of a positive integer.
// function computeFactors(num){
//     const factors = [];
//     for(let i = 1; i <= Math.sqrt(num); i++){
//         if(num % i === 0){
//             factors.push(i);
//             if(i !== num / i){
//                 factors.push(num / i);
//             }        
//         }
//     }
//     return factors.sort((a, b) => a - b);
// }
// console.log(computeFactors(28)); // Output: [1, 2, 4, 7, 14, 28]

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 14
// Write a JavaScript function to convert an amount to coins.
// Sample function : amountTocoins(46, [25, 10, 5, 2, 1])
// Output : 25, 10, 10, 1, 
// function amountToCoins(amount, coins){
//     const result = [];
//     for(const coin of coins){
//         while(amount >= coin){
//             amount -= coin;
//             result.push(coin);
//         }
//     }
//     return result;
// }
// console.log(amountToCoins(46, [25, 10, 5, 2, 1])); // Output: [25, 10, 10, 1]

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 15
// Write a JavaScript function to compute the value of bn where n is the exponent and b is the base.
// function power(b, n){
//     return Math.pow(b, n);
// }
// console.log(power(2, 3)); // Output: 8
// console.log(power(5, 4)); // Output: 625

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 16
// Write a JavaScript function to extract unique characters from a string.
// function uniqueCharacters(str){
//     return Array.from(new Set(str)).join('');
// }
// console.log(uniqueCharacters("hello")); // Output: "helo"
// console.log(uniqueCharacters("javascript")); // Output: "javscript"

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 17
// Write a JavaScript function to get the number of occurrences of each letter in specified string.
// function letterOccurrences(str){
//     const occurrences = {};
//     for(const char of str){
//         occurrences[char] = (occurrences[char] || 0) + 1;
//     }
//     return occurrences;
// }
// console.log(letterOccurrences("hello")); 
// console.log(letterOccurrences("javascript")); 

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 18
// Write a function for searching JavaScript arrays with a binary search.
// function binarySearch(arr, target){
//     let left = 0;
//     let right = arr.length - 1;    
//     while(left <= right){
//         const mid = Math.floor((left + right) / 2);
//         if(arr[mid] === target){
//             return mid;

//         } else if(arr[mid] < target){
//             left = mid + 1;
//         } else {
//             right = mid - 1;
//         }
//     }
//     return -1;
// }
// console.log(binarySearch([1, 2, 3, 4, 5], 3)); // Output: 2
// console.log(binarySearch([1, 2, 3, 4, 5], 6)); // Output: -1

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 19
// Write a JavaScript function that returns array elements larger than a number.
// function elementsLargerThan(arr, num){
//     return arr.filter(element => element > num);
// }
// console.log(elementsLargerThan([1, 2, 3, 4, 5], 3)); 
// console.log(elementsLargerThan([10, 20, 30, 40, 50], 25));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 20
// Write a JavaScript function that generates a string id (specified length) of random characters.
// function generateRandomId(length){
//     const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
//     let result = '';
//     for(let i = 0; i < length; i++){
//         result += chars.charAt(Math.floor(Math.random() * chars.length));
//     }
//     return result;
// }
// console.log(generateRandomId(8)); 
// console.log(generateRandomId(12));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 21
// Write a JavaScript function to get all possible subset with a fixed length (for example 2)
// combinations in an array.
// function fixedLengthCombinations(arr, length){
//     const result = [];
//     const generate = (start, combo) => {
//         if(combo.length === length){
//             result.push([...combo]);

//             return;
//         }
//         for(let i = start; i < arr.length; i++){
//             combo.push(arr[i]);
//             generate(i + 1, combo);
//             combo.pop();
//         }
//     };

//     generate(0, []);
//     return result;
// }
// console.log(fixedLengthCombinations([1, 2, 3, 4], 2));
// Output: [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 22
// Write a JavaScript function that accepts two arguments, a string and a letter and the
// function will count the number of occurrences of the specified letter within the string.
// function countLetterOccurrences(str, letter){
//     const regex = new RegExp(letter, 'gi');
//     const matches = str.match(regex);
//     return matches ? matches.length : 0;
// }
// console.log(countLetterOccurrences("hello world", "o"));
// console.log(countLetterOccurrences("javascript is awesome", "a")); 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 23
// Write a JavaScript function to find the first not repeated character.
// function firstNonRepeatedChar(str){
//     const charCount = {};    
//     for(const char of str){
//         charCount[char] = (charCount[char] || 0) + 1;
//     }
//     for(const char of str){
//         if(charCount[char] === 1){
//             return char;
//         }
//     }
//     return null;
// }
// console.log(firstNonRepeatedChar("test")); 
// console.log(firstNonRepeatedChar("hello")); 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 24
// Write a JavaScript function to apply Bubble Sort algorithm.
// function bubbleSort(arr){
//     const n = arr.length;
//     for(let i = 0; i < n - 1; i++){
//         for(let j = 0; j < n - i - 1; j++){
//             if(arr[j] > arr[j + 1]){
//                 [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
//             }
//         }
//     }
//     return arr;
// }
// console.log(bubbleSort([64, 34, 25, 12, 22, 11, 90])); 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 25   
// Write a JavaScript function that accept a list of country names as input and returns the
// longest country name as output. 
// function longestCountryName(countries){
//     let longest = '';
//     for(const country of countries){
//         if(country.length > longest.length){
//             longest = country;
//         }
//     }
//     return longest;
// }
// console.log(longestCountryName(["Australia", "Germany", "United States of America", "India"])); 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 26
// Write a JavaScript function to find longest substring in a given a string without repeating characters.
// function longestSubstringWithoutRepeating(str){
//     let longest = '';
//     let current = '';
//     for(const char of str){
//         const index = current.indexOf(char);
//         if(index !== -1){
//             current = current.slice(index + 1);
//         }
//         current += char;
//         if(current.length > longest.length){
//             longest = current;
//         }
//     }
//     return longest;
// }
// console.log(longestSubstringWithoutRepeating("abcabcbb")); 
// console.log(longestSubstringWithoutRepeating("bbbbb")); 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 27
// Write a JavaScript function to find the longest palindromic substring in a given string. 
// function longestPalindromicSubstring(str){
//     let longest = '';
//     const isPalindrome = (s) => s === s.split('').reverse().join('');
//     for(let i = 0; i < str.length; i++){
//         for(let j = i + 1; j <= str.length; j++){
//             const substring = str.slice(i, j);
//             if(isPalindrome(substring) && substring.length > longest.length){
//                 longest = substring;
//             }
//         }
//     }
//     return longest;
// }
// console.log(longestPalindromicSubstring("babad")); 
// console.log(longestPalindromicSubstring("cbbd")); 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 28
//Write a JavaScript program to pass a 'JavaScript function' as parameter
// function executeFunction(fn){
//     return fn();
// }    
// function sampleFunction(){
//     return "Function executed!";
// }    
// console.log(executeFunction(sampleFunction)); 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Question 29   
// Write a JavaScript function to get the function name.
function getFunctionName(fn){
    return fn.name || 'anonymous';   
}
function sampleFunction(){
    return "Sample Function";
}
console.log(getFunctionName(sampleFunction)); 
console.log(getFunctionName(function(){})); 

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////