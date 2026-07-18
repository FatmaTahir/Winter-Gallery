
    const buttons = document.querySelectorAll(".gallery-menu li");
const items = document.querySelectorAll(".gallery-item");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        items.forEach(item => {

            if(filter==="all" || item.classList.contains(filter)){
                item.style.display="block";
            }else{
                item.style.display="none";
            }

        });

    });

});



const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const caption = document.getElementById("caption");

const images = document.querySelectorAll(".gallery-item img");

let currentIndex = 0;

images.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        currentIndex=index;
        showImage(currentIndex);

    });

});

function showImage(index){

    lightbox.style.display="flex";

    lightboxImg.src=images[index].src;

    caption.innerHTML=
        images[index].parentElement.querySelector("h3").innerText;

}

document.querySelector(".close").onclick=()=>{

    lightbox.style.display="none";

};

document.querySelector(".next").onclick=()=>{

    currentIndex++;

    if(currentIndex>=images.length){

        currentIndex=0;

    }

    showImage(currentIndex);

};

document.querySelector(".prev").onclick=()=>{

    currentIndex--;

    if(currentIndex<0){

        currentIndex=images.length-1;

    }

    showImage(currentIndex);

};

lightbox.onclick=(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

};


const hero = document.querySelector(".hero");

const backgrounds = [
    "photo-1.jpg",
    "photo-2.jpg",
    "photo-3.jpg"
];

let current = 0;

function changeBackground() {
    hero.style.backgroundImage = `url("${backgrounds[current]}")`;

    current++;

    if (current >= backgrounds.length) {
        current = 0;
    }
}

changeBackground();

setInterval(changeBackground, 7000);

const menuBtn = document.querySelector(".menu-btn");
const navItems = document.querySelector(".nav-items");

menuBtn.addEventListener("click", () => {
    navItems.classList.toggle("active");
});