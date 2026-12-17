/* parts of the code were taken from embla */
const rootNode = document.querySelector('.embla');
const viewportNode = rootNode.querySelector('.embla__viewport');
const button1 = document.getElementById('Button1')
const button2 = document.getElementById('Button2')
const button3 = document.getElementById('Button3')

const emblaApi = EmblaCarousel(
    viewportNode,
    { loop: true }
);

button1.addEventListener('click', () => {
    if (emblaApi.selectedScrollSnap() != 0) {
    emblaApi.scrollTo(0, false);
    }
});

button2.addEventListener('click', () => {
    if (emblaApi.selectedScrollSnap() != 1) {
    emblaApi.scrollTo(1, false);
    }
});
  
button3.addEventListener('click', () => {
    if (emblaApi.selectedScrollSnap() != 2) {
    emblaApi.scrollTo(2, false);
    }
});