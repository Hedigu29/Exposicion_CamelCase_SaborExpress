const slides = document.querySelectorAll(".slide");

let current = 0;

function showSlide(index){

    slides.forEach(slide=>{
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

    document.getElementById("current").textContent =
        index + 1;
}

document.addEventListener("keydown",(e)=>{

    if(e.key === "ArrowRight"){

        if(current < slides.length - 1){
            current++;
            showSlide(current);
        }
    }

    if(e.key === "ArrowLeft"){

        if(current > 0){
            current--;
            showSlide(current);
        }
    }

});

showSlide(current);