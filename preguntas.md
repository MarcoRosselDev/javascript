1. por que typeof(12) = typeof 12 ?   

    typeof no es una funcion, es un operador igual que +,- o *.   
    los parentesis funcionan y hacen parecer una funcion pero son para agrupar,   
    al igual que agrupamos los operadores (1 + 2 * 5) o typeof (1 + 4 - 2).  

    ¿Cuándo SÍ importan los paréntesis? (precedencia)
    Aquí está el detalle interesante. typeof tiene mayor precedencia que +, -, etc. Mira:

    ```javascript
    let x = 20;

    typeof x + "3"      // "number3"  →  (typeof x) + "3"
    typeof (x + "3")    // "string"   →  typeof (20 + "3") = typeof "203" 
    ```
    typeof x + "3" → primero se aplica typeof x = "number", luego "number" + "3" = "number3".

    typeof (x + "3") → los paréntesis fuerzan a evaluar x + "3" = "203" primero, y luego typeof "203" = "string".



2. porque typeof null = 'object' ?

    por que en 1995 el creador de el lenguaje javascript cometio el error
    de comparar su codigo numerico === 000 en c que es el mismo de el objeto

    para comparar en un if no podemos usar if (typeof null === 'object') { }
    para este caso debemos usar un truco:

    ```javascript
    if (Object.prototype.toString.call(x) === "[object Null]") {
        console.log("x es null");
    }
    // porque? porque es mas especifico con los tipos de objeto:
    function tipoReal(x) {
        return Object.prototype.toString.call(x);
    }

    console.log(tipoReal(null));        // "[object Null]"
    console.log(tipoReal(undefined));   // "[object Undefined]"
    console.log(tipoReal([]));          // "[object Array]"     ← typeof diría "object"
    console.log(tipoReal({}));          // "[object Object]"
    console.log(tipoReal(new Date()));  // "[object Date]"      ← typeof diría "object"
    console.log(tipoReal(20));          // "[object Number]"
    ```

3. cual es la diferencia en el siguiente codigo? function expression and declaration?

```javascript
// function delaration
function greet() {
  console.log("Hello there!");
}

// function expression
const getSum = function(x, y) {
    return x + y;
};
```