let carouselArr = [];

class Carousel {

    constructor(image, title, url) {
        this.image = image;
        this.title = title;
        this.url = url;
    }

    static Start(arr) {
        if (arr) {
            if (arr.length > 0) {
                Carousel._sequence = 0; 
                Carousel._size = arr.length; 
                Carousel.Next(); 
                 
                Carousel._interval = setInterval(() => { Carousel.Next(); }, 2000); 
            }
        } else {
            throw "O método Start precisa de um Array como parâmetro.";
        }
    }

    static Next() {
        const currentItem = carouselArr[Carousel._sequence];
        
        const carouselDiv = document.getElementById("carousel");
        const titleDiv = document.getElementById("carousel-title");

        carouselDiv.innerHTML = `<img src="img/${currentItem.image}" class="carousel-img">`;
        
        titleDiv.innerHTML = `<a href="${currentItem.url}">${currentItem.title}</a>`;

        Carousel._sequence++;

        if (Carousel._sequence >= Carousel._size) {
            Carousel._sequence = 0;
        }
    }
}