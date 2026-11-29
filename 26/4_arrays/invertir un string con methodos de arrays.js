const string = "hola mundo"
console.log(string.split()); // [ 'hola mundo' ]
console.log(string.split(""));
/* 
[
    'h', 'o', 'l', 'a',
    ' ', 'm', 'u', 'n',
    'd', 'o'
  ]
*/

console.log(string.split(" ")); // [ 'hola', 'mundo' ]

console.log(
    string.slice(0, 5)
);

const testing_array = "hola mundo"
console.log(testing_array.split("").reverse().join("")); // odnum aloh

