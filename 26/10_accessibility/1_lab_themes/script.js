let themes = [
    {
        name:'light',
        message: 'este es el tema light mdf!',
    },
    {
        name:'dark',
        message: 'este es el tema dark madafaka!',
    },
    {
        name:'pink',
        message: 'este es el tema pink , de prueba por ahora!',
    },
    {
        name:'purple',
        message: 'este es el tema purpura o morado, de prueba tambien',
    },
]

const btn = document.getElementById('theme-switcher-button')
const themeDropdwon = document.getElementById('theme-dropdown')

btn.addEventListener('click', () => {
    let hidden = themeDropdwon.hasAttribute('hidden')
    console.log(hidden);
    if (hidden) {
        themeDropdwon.removeAttribute('hidden')
        btn.setAttribute('aria-expanded','true')
    } else {
        themeDropdwon.setAttribute('hidden', null)
        btn.setAttribute('aria-expanded','false')
    }

})

const body = document.querySelector('body')
const paraMessage = document.getElementById('message')

const btns = themeDropdwon.childNodes;

function handleBtn(btnName, key) {
    body.setAttribute('class', btnName)
    paraMessage.innerText = themes[key].message
}

btns.forEach((element, key) => {
    element.addEventListener('click', () => handleBtn(element.id, key))
});


// const btns = document.querySelectorAll('.')