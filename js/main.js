// Choose The School

var totalCards = document.getElementById('cards')
var dots = document.getElementById('dots')

var totalDots = totalCards.children.length
console.log(totalDots)

if(totalDots > 1){
    for(var i = 1; i<=totalDots; i++){
        console.log(i)
        dots.innerHTML += '<div class="dot"></div>'
    }
}

totalCards.addEventListener('scroll', () => {
    let scrollPosition = totalCards.scrollLeft;
    let cardWidth = totalCards.offsetWidth;
    let currentIndex = Math.round(scrollPosition / cardWidth);
    let dots = document.querySelectorAll('.dot');
    dots.forEach((item,index) => {if(index === currentIndex){item.classList.add("active");}else{item.classList.remove("active")}});
})

// Exhibition Section

var exhibition = document.querySelector('.exhibition')

var exhibitionCards = document.querySelector('.exhibitionCards')

var slides = document.querySelectorAll('.exhibitionCard')

console.log('slides',slides.length)

const slideWidth = 350;

let index = 1;

exhibitionCards.append(slides[0].cloneNode(true))
exhibitionCards.prepend(slides[slides.length - 1].cloneNode(true))

exhibitionCards.style.transform = `translateX(-${index * slideWidth}px)`;

setInterval(() => {
    index++;
    exhibitionCards.style.transform = `translateX(-${index * slideWidth}px)`;
    exhibitionCards.addEventListener('transitionend', () => {
        if(index == slides.length + 1){
            exhibitionCards.style.transition = "none";
            index = 1;
            exhibitionCards.style.transform = `translateX(-${slideWidth}px)`;
            exhibitionCards.offsetHeight; // force reflow
            exhibitionCards.style.transition = "transform 0.6s ease";

        }

    },{once:true})

}, 2000);


function prev() {
    index--;
    exhibitionCards.style.transform = `translateX(-${index * slideWidth}px)`;

}

function nxt() {
    if(index > slides.length){
        index++;
    }
    exhibitionCards.style.transform = `translateX(-${index * slideWidth}px)`;
}

// School Logos Cards

// var schoolLogosCards = document.querySelector('.schoolLogosCards')

// const schoolLogosSilderWidth = 100

// var schoolLogosCardsIndex = 1

// setInterval(() =>{
//     schoolLogosCardsIndex++
//     schoolLogosCards.style.transform = `translateX(-${schoolLogosCardsIndex * schoolLogosSilderWidth}px)`
// },2000)