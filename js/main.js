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

// // Exhibition Section

const track = document.querySelector('[exibition-marquee="wrapper"]')
const slideWidth = 350
let index = 0

// clone once
if (!track.dataset.cloned) {
  [...track.children].forEach(card => {
    track.appendChild(card.cloneNode(true))
  })
  track.dataset.cloned = 'true'
}

const totalSlides = track.children.length / 2

function update(withTransition = true) {
  track.style.transition = withTransition ? 'transform 0.5s linear' : 'none'
//   track.style.transform = `translateX(-${index * slideWidth}px)`
}

function nxt() {
  index++
  update()

  if (index >= totalSlides) {
    setTimeout(() => {
      index = 0
      update(false) // jump back invisibly
    }, 500)
  }
}

function prev() {
  if (index > 0) index--
  update()
}

setInterval(nxt, 2000)

// Schools Logos

document.querySelectorAll('[fc-marquee="wrapper"]').forEach(item => {
    const child = Array.from(item.children)
    child.forEach(children => {
        item.appendChild(children.cloneNode(true))
    })
})