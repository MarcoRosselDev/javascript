// splice(starIndex, itemsToRemove, item1, item2)

let colors = ["red", "green", "blue"];
colors.splice(1, 0, "yellow", "purple");

console.log(colors); // ["red", "yellow", "purple", "green", "blue"]

let numbers = [1, 2, 3, 4, 5];
numbers.splice(1, 2, 6, 7, 8);

console.log(numbers); // [1, 6, 7, 8, 4, 5]

/* evitar la mutacion con copias ...copy */

let original = [1, 2, 3, 4, 5];
let copy = [...original]; // shallow copy
copy.splice(2, 1, 6);

console.log(original); // [1, 2, 3, 4, 5]
console.log(copy);     // [1, 2, 6, 4, 5]

console.log("asdfa".includes("a")); // true
console.log(copy.includes(6)); // true
