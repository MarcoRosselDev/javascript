"use strict"

function steamrollArray(arr) {
    let flat = []

    function checkArray(array) {
        array.forEach((element, index, subArray) => {
            if (Array.isArray(element) && element.length > 0) {
                // iterar denuevo
                checkArray(subArray[index])
            } else if (Array.isArray(element) && element.length === 0) {
                // no hacer nada (continue) 
            } else {
                flat.push(element)
            }        
        }); 
    }

    arr.forEach((item, index, array) => {
        if (Array.isArray(item) && item.length > 0) {
            // iterar denuevo
            checkArray(array[index])
        } else if (Array.isArray(item) && item.length === 0) {
            // no hacer nada (continue) 
        } else {
            flat.push(item)
        }        
    });
    return flat
}

console.log(steamrollArray([[1], [], [2, [3]]]))
console.log(steamrollArray([1, {"foo": "bar"}, [2]]))
console.log(steamrollArray(["baz", [1, 2], {}]))