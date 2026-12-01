/* let array = [1,2,3,4, "nombre", true, {
    edad: 30
}] */

let array = "marco 12"

for (const key in array) {
    //if (!Object.hasOwn(array, key)) continue;
    
    const element = array[key];
    console.log(element, array[key]);
}

/*  ** _segun fcc no debo usar for in en un array porque?

    for...in iterates over all enumerable properties, including inherited
    properties and non-numeric properties, which may lead to unexpected
    results.

*/