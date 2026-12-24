console.log('hola mundo');

function test(input) {
    if (typeof input !== "string") {
        // throw new TypeError("Input must be a string.");
        throw new TypeError("Input must be a string.");
    }
    
    return input.toUpperCase();
}

try {
    test(68)
} catch (error) {
    console.error(error);
}


console.log("everything steall working");
