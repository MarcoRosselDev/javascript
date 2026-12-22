const closeBtn = document.getElementById('close-btn')
const lightBox = document.querySelector('.lightbox')
const lightboxImage = document.getElementById('lightbox-image')

closeBtn.addEventListener('click', ()=>{
    lightBox.style.display = 'none'
})

let imgs = document.querySelectorAll('.gallery-item')

let urls = [
    'https://cdn.freecodecamp.org/curriculum/labs/stonehenge.jpg',
    'https://cdn.freecodecamp.org/curriculum/labs/storm.jpg',
    'https://cdn.freecodecamp.org/curriculum/labs/trees.jpg'
]

function handleClickBtn(key) {
    lightBox.style.display = 'flex'
    console.log(key);
    lightboxImage.src= urls[key]
}

lightBox.addEventListener('click', ()=>{
    lightBox.style.display = 'none'
})

imgs.forEach((btn, key) => btn.addEventListener('click', ()=>handleClickBtn(key)))