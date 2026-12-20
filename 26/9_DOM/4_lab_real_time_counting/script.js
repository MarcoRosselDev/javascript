'use strict'
const textInput = document.getElementById('text-input')
const chaCount = document.getElementById('char-count')
const counSpam = document.querySelector('.count-spam')

let lg = textInput.value.length
// let count = counSpam.innerText.split('/')[0]

textInput.addEventListener('input', e => {
    console.log(textInput.value.length);
    if (lg >=50) {        
        chaCount.style.color = 'red'
        return
    } else {
        chaCount.style.color = 'black'
        lg = textInput.value.length
        counSpam.innerText = `${lg}/50`
    }
})