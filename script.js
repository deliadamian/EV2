document.addEventListener('DOMContentLoaded', () => {
    const titluMonitorizare = document.getElementById('titlu-monitorizare');
    const containerStatic = document.getElementById('container-imagini-monitorizare');
    const slideshowContainer = document.getElementById('slideshow-container');
    
    const images = [
        "imgcpu.png", 
        "imgmemory.png", 
        "imgdisk.png",
        "imgnetwork.png" 
    ];
    
    let slideIndex = 0;
    let slideshowInterval = null;
    const transitionTime = 3000; 

    function buildSlideshow() {
        slideshowContainer.innerHTML = '';
        imageSources.forEach((src, index) => {
            const slide = document.createElement('div');
            slide.classList.add('slide');
            slide.style.display = 'none';
            slide.innerHTML = `<img src="${src}" alt="Slide ${index + 1}" style="width:100%;">`; 
            slideshowContainer.appendChild(slide);
        });
    }

    function showSlides() {
        const slides = document.getElementsByClassName("slide");
        
        if (slides.length === 0) return;

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1; 
        }
        
        slides[slideIndex - 1].style.display = "block";
    }

    function startSlideshow() {
        if (slideshowInterval) {
            clearInterval(slideshowInterval);
        }
        showSlides(); 
        // Seteaza intervalul de 3 secunde
        slideshowInterval = setInterval(showSlides, transitionTime);
    }
    
    titluMonitorizare.addEventListener('dblclick', () => {
        const isSlideshowHidden = slideshowContainer.classList.contains('ascuns');

        if (isSlideshowHidden) {
            containerStatic.classList.add('ascuns'); 
            slideshowContainer.classList.remove('ascuns'); 
            
            buildSlideshow();
            slideIndex = 0; 
            startSlideshow();
            
        } else {
            clearInterval(slideshowInterval); 
            slideshowContainer.classList.add('ascuns'); 
            containerStatic.classList.remove('ascuns'); 
        }
    });

    buildSlideshow(); 
});