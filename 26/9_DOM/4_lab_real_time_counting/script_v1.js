'use strict'
const textInput = document.getElementById('text-input')
const chaCount = document.getElementById('char-count')
const counSpam = document.querySelector('.count-spam')

let countStr = counSpam.innerText
countStr.split('/')

// Definimos el límite máximo como una constante para mayor claridad
const MAX_LENGTH = 50;

textInput.addEventListener('beforeinput', (event) => {
    // Si la longitud actual ya alcanzó el límite...
    if (textInput.value.length >= MAX_LENGTH) {
        // ...y la acción que se intenta realizar no es para borrar texto, la cancelamos.
        // 'deleteContentBackward' es para Backspace y 'deleteContentForward' para Delete.
        if (event.inputType !== 'deleteContentBackward' && event.inputType !== 'deleteContentForward') {
            event.preventDefault();
            // Opcional: puedes dar feedback visual aquí (ej. poner el contador en rojo).
        }
    }
});

let count = +countStr[0]
textInput.addEventListener('input', (event)=>{
    // console.log(textInput.value)
    const input = textInput.value
    input.length
    count++
    if (count>=50) {
        chaCount.style.color = 'red'
        // ya no se puede seguir escribiendo
    }
    counSpam.innerText = `${count}/50`

    console.log(input.length);
})