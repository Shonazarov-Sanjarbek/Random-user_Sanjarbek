const body = document.querySelector('body')
const darkBtn = document.getElementById('dark-btn')
const lightBtn = document.getElementById('light-btn')


//  toggle mode
const modeLocal = localStorage.getItem('mode')

const btn = () => {
    darkBtn.classList.toggle('hidden')
    lightBtn.classList.toggle('hidden')
}

if (modeLocal) {
    body.classList.add('dark-mode')
    btn()
}
const toggleModeBtn = () => {
    btn()
    body.classList.toggle('dark-mode')

}

darkBtn.addEventListener("click", () => {
    toggleModeBtn()
    localStorage.setItem('mode', 'dark-mode')
})

lightBtn.addEventListener("click", () => {
    toggleModeBtn()
    localStorage.setItem('mode', '')
})