const menuBtn=document.querySelector(".menu-btn");
const navLinks=document.querySelector(".nav-links");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}


window.addEventListener("scroll",()=>{

const header=document.querySelector(".header");

if(header){

if(window.scrollY>50){

header.style.padding="12px 8%";

}else{

header.style.padding="18px 8%";

}

}

});



const counters=document.querySelectorAll(".counter");


counters.forEach(counter=>{

counter.innerText="0";


const updateCounter=()=>{

const target=+counter.getAttribute("data-target");

const current=+counter.innerText;

const increment=target/100;


if(current<target){

counter.innerText=Math.ceil(current+increment);

setTimeout(updateCounter,20);

}else{

counter.innerText=target+"+";

}

};


const observer=new IntersectionObserver(entries=>{

if(entries[0].isIntersecting){

updateCounter();

observer.disconnect();

}

});


observer.observe(counter);

});