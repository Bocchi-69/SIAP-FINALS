let currentLocation = 0;
const totalLocations = 3;

function nextLocation() {
    if (currentLocation < totalLocations - 1) {
        currentLocation++;
        updateSlider();
    }
}

function prevLocation() {
    if (currentLocation > 0) {
        currentLocation--;
        updateSlider();
    }
}
// LOCATION SLIDER
function updateSlider() {
    const slider = document.querySelector('.section4-slider');
    const prevButton = document.querySelector('.nav-button.prev');
    const nextButton = document.querySelector('.nav-button.next');
    
    // Slide to current location
    slider.style.transform = `translateX(-${currentLocation * 100}%)`;
    
    // Show/hide prev button
    if (currentLocation > 0) {
        prevButton.style.display = 'flex';
    } else {
        prevButton.style.display = 'none';
    }
    
    // Show/hide next button
    if (currentLocation < totalLocations - 1) {
        nextButton.style.display = 'flex';
    } else {
        nextButton.style.display = 'none';
    }
}

// PROJECT CAROUSEL SLIDER - SECTION 4
let currentCard = 0;
const totalCard = 3;

function nextCard4() {
    if (currentCard < totalCard - 1) {
        currentCard++;
        updateSlider4();
    }
}

function prevCard4() {
    if (currentCard > 0) {
        currentCard--;
        updateSlider4();
    }
}

function updateSlider4() {
    const slider4 = document.querySelector('.section4-slider');
    const cards = document.querySelectorAll('.work-card');
    const prevButton4 = document.querySelector('.nav-button-4.prev');
    const nextButton4 = document.querySelector('.nav-button-4.next');
    
    slider4.style.transform = `translateX(-${currentCard * 100}%)`;
    
    cards.forEach((card, index) => {
        if (index === currentCard) {
            card.style.transform = 'scale(1)';
            card.style.opacity = '1';
        } else {
            card.style.transform = 'scale(0.85)';
            card.style.opacity = '0.6';
        }
    });
    
    if (currentCard > 0) {
        prevButton4.style.display = 'flex';
    } else {
        prevButton4.style.display = 'none';
    }
    
    if (currentCard < totalCard - 1) {
        nextButton4.style.display = 'flex';
    } else {
        nextButton4.style.display = 'none';
    }
}

updateSlider4();