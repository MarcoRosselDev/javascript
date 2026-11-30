const mi_objeto = {
    nombre: "marco",
    edad: 33,
    test_undefined: undefined,
    test_null_value: null
}

// console.log("job" in mi_objeto); // false

// console.log(Object.hasOwn(mi_objeto, "job")); // false
// console.log(Object.hasOwn(mi_objeto, "edad")); // true

// console.log(mi_objeto.job !== undefined) // false
// console.log(mi_objeto.nombre !== undefined) // true

console.log(mi_objeto.hasOwnProperty("test_undefined")); // true

/* 
Este es un ejemplo de por que este metodo tiene sus limitaciones
porque tambien podemos explicitamente dar un valor de undefined a alguna propiedad
*/
console.log(mi_objeto.test_undefined !== undefined); // false
