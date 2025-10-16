const mainContainer = document.getElementById("container")
const hiddenBackground = document.getElementById("background")
const selfie = document.getElementById("selfie")
const birthdayButton = document.getElementById("birthdayButton")
const bio = document.getElementById("bio")
const body = document.body

document.addEventListener("DOMContentLoaded",() => {
    const animatedElement = document.querySelector('.animated-element')
    animatedElement.classList.add("play-animation")
})
const openSurprise = () => {
    mainContainer.style.boxShadow = "0px 0px 75px 5px gray"
    mainContainer.style.border = "0.1rem solid white"
    birthdayButton.innerHTML = "Close"
    setTimeout(() => {
        mainContainer.style.boxShadow = "0px 0px 0px 0px"
    }, 800);
    setTimeout(() => {
        hiddenBackground.style.display = "flex"
        hiddenBackground.style.transtition = "2s"
        hiddenBackground.style.animation= "1.2s reveal"
    }, 3000);
    mainContainer.style.animation = "1s expand ease"
    setTimeout(() => {
        mainContainer.style.animation = "1.2s expand3 ease"
        mainContainer.style.height = "600px"
    }, 830);
    mainContainer.style.Width = "300px"
    birthdayButton.style.width = "80%"
    setTimeout(() => {
        showContent()
    }, 2000)
}
// setTimeout(function(){
// body.body.="";
// },500);
birthdayButton.addEventListener(("click"), () => {
    birthdayButton.style.display = "none"
})

const showContent = () => {
    selfie.style.animation = "2s reveal"
    selfie.style.animation = ".8s expand2"
    selfie.style.opacity = "1"
    selfie.style.display = "flex"
    bio.style.display = "flex"
    bio.style.animation = "0.8s expand2"
    birthdayButton.style.animation = "0.9s expand2"
    birthdayButton.style.animation = "1.2s gradient"
}
