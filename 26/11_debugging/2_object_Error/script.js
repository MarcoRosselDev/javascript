/* let firstNumber = 5;
let secondNumber = 10;
debugger; // Code execution pauses here
let sum = firstNumber + secondNumber;
console.log(sum); */

function calculateTotalPrice(price, discountPercentage) {
    debugger
    let discountAmount = (price * discountPercentage) / 100
    let totalPrice = price - discountAmount
    debugger
    console.log(`Original Price: ${price}`)
    console.log(`Discount Amount: ${discountAmount}`)
    console.log(`Total Price after Discount: ${totalPrice}`)
   
    return totalPrice
}

let price = 100
let discount = 15

let finalPrice = calculateTotalPrice(price, discount)
console.log(`Final Price: ${finalPrice}`);