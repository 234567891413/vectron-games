/* parts of the code were taken from embla */
const rootNode = document.querySelector('.embla');
const viewportNode = rootNode.querySelector('.embla__viewport');
const progressNode = document.querySelector('.embla__progress')
const bg = document.querySelector('.carousel__bg');

const emblaApi = EmblaCarousel(
    viewportNode,
    { loop: true },
    [EmblaCarouselAutoplay({
        delay: 4000,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
    })]
);

const bgImgs = emblaApi.slideNodes().map((slide) => {
    const img = document.createElement('img');
    if (navigator.userAgent.includes("Edg")) {
      img.src = slide.querySelector('img').src.replace(".png", "_bg.png")
    } else {
      img.src = slide.querySelector('img').src.replace(".png", "_bg.jxl")
    }
    bg.appendChild(img);
    return img;
})

const updateCurrentBg = () => {
    const current = emblaApi.selectedScrollSnap();
    bgImgs.forEach((img, i) => img.classList.toggle('is-active', i===current));
};

emblaApi.on('select', updateCurrentBg);
emblaApi.on('reInit', updateCurrentBg);
updateCurrentBg();
