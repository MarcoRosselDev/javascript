let testArray = ['marco',,2,'str',true]

testArray.forEach((item,index,array) => {
    console.log(item, index, array);
})

// interesante, el item undefined puesto
// intencionalmente no lo imprimio
// pero si se cuenta como index y el siguiente
// item es 2

