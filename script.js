// IMAGE UPLOAD FOR SECTIONS
document.querySelectorAll(".section-img").forEach(img => {
    img.addEventListener("click", () => {
        let input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";

        input.onchange = e => {
            img.src = URL.createObjectURL(e.target.files[0]);
        };

        input.click();
    });
});

// MUSIC PLAYER
document.getElementById("audio-upload").addEventListener("change", function() {
    let file = this.files[0];
    let player = document.getElementById("audio-player");
    player.src = URL.createObjectURL(file);
});

// IMAGE CAROUSEL
let carouselImages = [];
let currentIndex = 0;

document.getElementById("carousel-upload").addEventListener("change", function() {
    carouselImages = Array.from(this.files).map(file => URL.createObjectURL(file));
    currentIndex = 0;
    updateCarousel();
});

function updateCarousel() {
    if (carouselImages.length > 0) {
        document.getElementById("carousel-img").src = carouselImages[currentIndex];
    }
}

document.querySelector(".carousel-btn.left").addEventListener("click", () => {
    if (carouselImages.length > 0) {
        currentIndex = (currentIndex - 1 + carouselImages.length) % carouselImages.length;
        updateCarousel();
    }
});

document.querySelector(".carousel-btn.right").addEventListener("click", () => {
    if (carouselImages.length > 0) {
        currentIndex = (currentIndex + 1) % carouselImages.length;
        updateCarousel();
    }
});

