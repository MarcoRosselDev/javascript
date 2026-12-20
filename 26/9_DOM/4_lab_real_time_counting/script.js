'use strict'
const textInput = document.getElementById('text-input')
const chaCount = document.getElementById('char-count')
const counSpam = document.querySelector('.count-spam')

let lg = textInput.value.length
// let count = counSpam.innerText.split('/')[0]

textInput.addEventListener('input', e => {
    lg = textInput.value.length
    // console.log(textInput.value.length);
    if (lg >= 50) {        
        chaCount.style.color = 'red'
        lg = 50
        counSpam.innerText = `${lg}/50`

        const trimedArr = textInput.value.slice(0, 50)
        textInput.value = trimedArr
        return
    }
    chaCount.style.color = 'black'
    // lg = textInput.value.length
    counSpam.innerText = `${lg}/50`
})