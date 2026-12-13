/* let testArray = ['marco',,2,'str',true]

testArray.forEach((item,index,array) => {
    console.log(item, index, array);
})
 */
// interesante, el item undefined puesto
// intencionalmente no lo imprimio
// pero si se cuenta como index y el siguiente
// item es 2


/* const numbers = [1, 1, 1, 1, 1];
let sum = 0;
const forEachRes = numbers.forEach(num => {
  return (sum += num);
});
const mapRes = numbers.map(num => {
  return (sum += num);
});

console.log(forEachRes,mapRes);
 */

const originalArray = [{ id: 1 }, { id: 2 }, { id: 3 }];
const filteredArray = originalArray.filter(item => item.id > 1);
filteredArray[0].id = 4;

console.log(originalArray);