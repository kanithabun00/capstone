const navElement = document.querySelector('#theNav')
const btnElement = document.querySelector('#theButton')

btnElement.addEventListener('click', () => {
    navElement.classList.toggle('open')
    btnElement.classList.toggle('open')
})